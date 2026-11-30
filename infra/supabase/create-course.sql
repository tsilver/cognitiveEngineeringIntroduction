-- create-course.sql
-- Creates an isolated namespace for ONE course offering inside a SHARED Supabase project:
--   * schema            <course_key>            all of the course's tables live here
--   * role              <course_key>_owner      owns the schema; used only to run migrations
--   * role              <course_key>_app        what the web app connects as: read/write rows, nothing else
--   * storage buckets   <course-key>-recordings, <course-key>-files   (private)
--
-- How to use (full steps in infra/supabase/README.md):
--   1. Change course_key on the line marked >>> below. Nothing else needs editing.
--   2. Run the whole script in the Supabase dashboard: SQL Editor, signed in as a project admin.
--   3. Copy the two generated passwords from the result grid straight into your password manager
--      or Vercel. They are shown ONCE and are not stored anywhere else.
--   4. Run it again any time: it only creates what is missing and never changes existing passwords.
--
-- It never touches other projects' schemas, tables, roles or buckets.

create temp table if not exists _course_credentials (role text, password text);

do $$
declare
  course_key  text := 'cogeng_wilm_s27';   -- >>> lowercase letters, digits, underscores; start with a letter; <= 30 chars
  owner_role  text := course_key || '_owner';
  app_role    text := course_key || '_app';
  bucket_base text := replace(course_key, '_', '-');
  pw          text;
begin
  if course_key !~ '^[a-z][a-z0-9_]{2,29}$' then
    raise exception 'course_key "%" must match ^[a-z][a-z0-9_]{2,29}$', course_key;
  end if;

  -- 1. Roles. Random 64-character hex passwords, recorded once in _course_credentials.
  if not exists (select 1 from pg_roles where rolname = owner_role) then
    pw := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
    execute format('create role %I login noinherit nocreatedb nocreaterole nobypassrls password %L', owner_role, pw);
    insert into _course_credentials values (owner_role, pw);
  end if;

  if not exists (select 1 from pg_roles where rolname = app_role) then
    pw := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
    execute format('create role %I login noinherit nocreatedb nocreaterole nobypassrls password %L', app_role, pw);
    insert into _course_credentials values (app_role, pw);
  end if;

  -- The admin running this script must be a member of the owner role to give it the schema.
  execute format('grant %I to current_user', owner_role);

  -- 2. Schema, owned by the owner role. Nobody else gets anything by default.
  execute format('create schema if not exists %I authorization %I', course_key, owner_role);
  execute format('revoke all on schema %I from public', course_key);
  execute format('grant usage on schema %I to %I', course_key, app_role);

  -- 3. Whatever the owner creates later (via migrations) is usable by the app, rows only.
  execute format('alter default privileges for role %I in schema %I grant select, insert, update, delete on tables to %I', owner_role, course_key, app_role);
  execute format('alter default privileges for role %I in schema %I grant usage, select on sequences to %I', owner_role, course_key, app_role);
  execute format('alter default privileges for role %I in schema %I revoke execute on functions from public', owner_role, course_key);
  execute format('alter default privileges for role %I in schema %I grant execute on functions to %I', owner_role, course_key, app_role);
  -- Grants for anything that already exists (re-runs).
  execute format('grant select, insert, update, delete on all tables in schema %I to %I', course_key, app_role);
  execute format('grant usage, select on all sequences in schema %I to %I', course_key, app_role);

  -- 4. Both roles look in the course schema first; the app role gets a statement timeout.
  execute format('alter role %I set search_path = %I', owner_role, course_key);
  execute format('alter role %I set search_path = %I', app_role, course_key);
  execute format('alter role %I set statement_timeout = %L', app_role, '15s');
  execute format('alter role %I connection limit 40', app_role);

  -- 5. Private storage buckets. Files are served to students only through short-lived signed URLs.
  insert into storage.buckets (id, name, public)
  values (bucket_base || '-recordings', bucket_base || '-recordings', false),
         (bucket_base || '-files',      bucket_base || '-files',      false)
  on conflict (id) do nothing;
end $$;

-- 6. Results. Copy the passwords now (only shown when a role was created in this run).
select role, password from _course_credentials;

-- 7. Checks. Edit course_key in the CTE to match the one above.
with k as (select 'cogeng_wilm_s27'::text as course_key)
select 'schema owner' as check, nspowner::regrole::text as result
  from pg_namespace, k where nspname = k.course_key
union all
select 'app role bypasses RLS? (must be false)', rolbypassrls::text
  from pg_roles, k where rolname = k.course_key || '_app'
union all
select 'tables outside the course the app can read (must be 0)', count(*)::text
  from information_schema.role_table_grants g, k
 where g.grantee in (k.course_key || '_app')
   and g.table_schema <> k.course_key
union all
select 'course tables WITHOUT row-level security (must be 0 after migrations)', count(*)::text
  from pg_class c join pg_namespace n on n.oid = c.relnamespace, k
 where n.nspname = k.course_key and c.relkind = 'r' and not (c.relrowsecurity and c.relforcerowsecurity)
union all
select 'buckets', string_agg(id || case when public then ' (PUBLIC!)' else ' (private)' end, ', ')
  from storage.buckets, k where id like replace(k.course_key, '_', '-') || '-%';
