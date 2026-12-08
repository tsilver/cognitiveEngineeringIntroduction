-- 0001_slide_interactions.sql
-- Accounts, slide responses with Socratic dialogues, and per-slide notes for one course offering.
-- Run with the OWNER connection string (DATABASE_MIGRATION_URL), never as postgres:
--   psql "$DATABASE_MIGRATION_URL" -v ON_ERROR_STOP=1 -f infra/supabase/migrations/0001_slide_interactions.sql
-- Everything is created inside the course schema (the owner role's search_path). Nothing outside it is touched.
-- Safe to re-run.

begin;

do $$ begin
  if current_schema() is null or current_schema() in ('public', 'pg_catalog') then
    raise exception 'Run this as the course owner role so the course schema is first on the search_path (got %).', current_schema();
  end if;
end $$;

create table if not exists users (
  id          bigint generated always as identity primary key,
  email       text not null unique check (email = lower(email)),
  name        text not null default '',
  role        text not null default 'student' check (role in ('student', 'instructor')),
  created_at  timestamptz not null default now(),
  last_seen_at timestamptz
);

-- One-time sign-in links. Only a SHA-256 hash of the token is stored.
create table if not exists login_tokens (
  token_hash  text primary key,
  email       text not null,
  name        text not null default '',
  expires_at  timestamptz not null,
  used_at     timestamptz,
  created_at  timestamptz not null default now()
);
create index if not exists login_tokens_email_idx on login_tokens (email, created_at desc);

-- A student's answer to one prompt on one slide. One row per student per prompt; editing updates it.
create table if not exists slide_responses (
  id            bigint generated always as identity primary key,
  user_id       bigint not null references users(id) on delete cascade,
  week          int not null,
  deck_version  text not null,
  slide         int not null,          -- 1-based slide number in that deck version
  item          int not null default 0, -- which prompt on the slide
  body          text not null check (length(body) between 1 and 4000),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (user_id, week, deck_version, slide, item)
);
create index if not exists slide_responses_slide_idx on slide_responses (week, deck_version, slide, updated_at);

-- Socratic follow-up on a response (spec section 12.5: dialogues / dialogue_turns).
create table if not exists dialogues (
  id            bigint generated always as identity primary key,
  user_id       bigint not null references users(id) on delete cascade,
  response_id   bigint references slide_responses(id) on delete cascade,
  evaluation_id bigint,                -- reserved for practice evaluations (milestone 3)
  week          int not null,
  prompt_ref    text not null,         -- prompt file and its hash
  model         text not null,
  status        text not null default 'open' check (status in ('open', 'closed')),
  created_at    timestamptz not null default now()
);
create unique index if not exists dialogues_response_idx on dialogues (response_id);

create table if not exists dialogue_turns (
  id           bigint generated always as identity primary key,
  dialogue_id  bigint not null references dialogues(id) on delete cascade,
  role         text not null check (role in ('student', 'tutor')),
  body         text not null,
  model        text,                   -- the model that actually answered (tutor turns)
  created_at   timestamptz not null default now()
);
create index if not exists dialogue_turns_dialogue_idx on dialogue_turns (dialogue_id, id);

-- Notes on any slide, from students or the instructor, about the content or its delivery.
-- An instructor can promote any note to a Teacher note; Teacher notes feed the next deck version.
create table if not exists slide_notes (
  id            bigint generated always as identity primary key,
  user_id       bigint not null references users(id) on delete cascade,
  week          int not null,
  deck_version  text not null,
  slide         int not null,
  kind          text not null check (kind in ('content', 'delivery')),
  body          text not null check (length(body) between 1 and 4000),
  teacher_note  boolean not null default false,
  promoted_by   bigint references users(id) on delete set null,
  created_at    timestamptz not null default now()
);
create index if not exists slide_notes_slide_idx on slide_notes (week, deck_version, slide, created_at);

-- Row-level security on every table (spec 12.4). The app connects as one role and authorizes in code,
-- so the policy admits only that role; any other role (including the anon key) sees nothing.
do $$
declare
  t text;
  app_role text := current_schema() || '_app';
begin
  foreach t in array array['users','login_tokens','slide_responses','dialogues','dialogue_turns','slide_notes'] loop
    execute format('alter table %I enable row level security', t);
    execute format('alter table %I force row level security', t);
    if not exists (select 1 from pg_policies where schemaname = current_schema() and tablename = t and policyname = t || '_app_all') then
      execute format('create policy %I on %I to %I using (true) with check (true)', t || '_app_all', t, app_role);
    end if;
  end loop;
end $$;

commit;
