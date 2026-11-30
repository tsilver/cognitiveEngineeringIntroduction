-- 0001_accounts_and_cohorts.sql — Milestone 2: accounts, cohorts, join codes.
-- Run in the Supabase SQL Editor (as a project admin), or with `npm run db:migrate`
-- using DATABASE_MIGRATION_URL. Runs as the course's owner role, so the tables belong
-- to the course schema and the app role gets row access through default privileges.
-- Course key: change all three occurrences of cogeng_wilm_s27 for another offering.

begin;
set local role cogeng_wilm_s27_owner;
set local search_path = cogeng_wilm_s27;

create table if not exists _migrations (id text primary key, applied_at timestamptz not null default now());
alter table _migrations enable row level security;
alter table _migrations force row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = current_schema() and tablename = '_migrations') then
    -- Only the owner role (migrations) may read or write the migration record; the app role may not.
    create policy migrations_owner on _migrations for all to cogeng_wilm_s27_owner using (true) with check (true);
  end if;
end $$;
do $$ begin
  if exists (select 1 from _migrations where id = '0001_accounts_and_cohorts') then
    raise exception 'Migration 0001_accounts_and_cohorts was already applied.';
  end if;
end $$;

create type user_role as enum ('student', 'instructor');

-- Auth.js tables (names and columns follow @auth/drizzle-adapter).
create table users (
  id text primary key default gen_random_uuid()::text,
  name text,
  email text not null unique,
  email_verified timestamptz,
  image text,
  display_name text,
  role user_role not null default 'student',
  created_at timestamptz not null default now()
);
create table accounts (
  user_id text not null references users(id) on delete cascade,
  type text not null,
  provider text not null,
  provider_account_id text not null,
  refresh_token text, access_token text, expires_at integer, token_type text,
  scope text, id_token text, session_state text,
  primary key (provider, provider_account_id)
);
create table sessions (
  session_token text primary key,
  user_id text not null references users(id) on delete cascade,
  expires timestamptz not null
);
create index sessions_user_id_idx on sessions(user_id);
create table verification_tokens (
  identifier text not null,
  token text not null,
  expires timestamptz not null,
  primary key (identifier, token)
);

-- Cohorts and enrollments.
create table cohorts (
  id uuid primary key default gen_random_uuid(),
  edition text not null,
  name text not null,
  join_code text not null unique check (join_code ~ '^[A-Z0-9]{8}$'),
  open boolean not null default true,
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now()
);
create table enrollments (
  user_id text not null references users(id) on delete cascade,
  cohort_id uuid not null references cohorts(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (user_id, cohort_id)
);
create index enrollments_cohort_idx on enrollments(cohort_id);

-- Audit trail of account and instructor actions.
create table events (
  id bigint generated always as identity primary key,
  actor_id text references users(id) on delete set null,
  type text not null,
  payload jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- Row-level security. The app sets app.user_id and app.role per transaction
-- (lib/db/index.ts, asUser). Auth.js runs before anyone is signed in, so the four
-- auth tables are open to the app role only; everything else is scoped per user.
alter table users enable row level security;               alter table users force row level security;
alter table accounts enable row level security;            alter table accounts force row level security;
alter table sessions enable row level security;            alter table sessions force row level security;
alter table verification_tokens enable row level security; alter table verification_tokens force row level security;
alter table cohorts enable row level security;             alter table cohorts force row level security;
alter table enrollments enable row level security;         alter table enrollments force row level security;
alter table events enable row level security;              alter table events force row level security;

create policy auth_app on users               for all to cogeng_wilm_s27_app using (true) with check (true);
create policy auth_app on accounts            for all to cogeng_wilm_s27_app using (true) with check (true);
create policy auth_app on sessions            for all to cogeng_wilm_s27_app using (true) with check (true);
create policy auth_app on verification_tokens for all to cogeng_wilm_s27_app using (true) with check (true);

-- Open cohorts can be looked up by join code (also before sign-in, to check a code);
-- closed cohorts only by instructors. Instructors manage cohorts.
create policy cohorts_read on cohorts for select to cogeng_wilm_s27_app
  using (open or current_setting('app.role', true) = 'instructor');
create policy cohorts_manage on cohorts for all to cogeng_wilm_s27_app
  using (current_setting('app.role', true) = 'instructor') with check (current_setting('app.role', true) = 'instructor');

-- Students see and create only their own enrollments; instructors see and manage all.
create policy enrollments_own on enrollments for select to cogeng_wilm_s27_app
  using (user_id = current_setting('app.user_id', true) or current_setting('app.role', true) = 'instructor');
create policy enrollments_join on enrollments for insert to cogeng_wilm_s27_app
  with check (user_id = current_setting('app.user_id', true));
create policy enrollments_manage on enrollments for delete to cogeng_wilm_s27_app
  using (current_setting('app.role', true) = 'instructor');

-- Events: anyone signed in may record their own; only instructors read them.
create policy events_write on events for insert to cogeng_wilm_s27_app
  with check (actor_id = current_setting('app.user_id', true));
create policy events_read on events for select to cogeng_wilm_s27_app
  using (current_setting('app.role', true) = 'instructor');

-- _migrations: no policy for the app role, so the app cannot read or change it.

insert into _migrations (id) values ('0001_accounts_and_cohorts');
commit;
