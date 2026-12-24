-- First tables, for Milestone 1.
-- Both learners can read each other's progress. Each can change only their own.
-- Anything that affects a score or a balance is written by the server alone.
-- Duels, the pot and rewards get their own migrations when they're built. Streaks are counted from finished sessions.

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  -- Two seats, so there can never be a third learner.
  seat text not null unique check (seat in ('a', 'b')),
  display_name text not null check (char_length(display_name) between 1 and 14),
  trophy text check (char_length(trophy) <= 80),
  is_owner boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index one_owner on public.profiles (is_owner) where is_owner;

-- A signed-in stranger without a seat sees nothing, even if sign-up is switched on by mistake.
create function private.is_learner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()));
$$;
revoke all on function private.is_learner() from public;
grant execute on function private.is_learner() to authenticated;

create table public.sessions (
  learner_id uuid not null references public.profiles (id) on delete cascade,
  day smallint not null check (day between 1 and 182),
  beat smallint not null default 0 check (beat between 0 and 20),
  -- Time left in this beat when it was last saved, and when the clock was last started. Null means paused.
  beat_left_ms integer not null default 0 check (beat_left_ms between 0 and 7200000),
  running_since timestamptz,
  -- Answers and drafts, so a refresh loses nothing.
  state jsonb not null default '{}' check (pg_column_size(state) < 200000),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  primary key (learner_id, day)
);

create table public.quiz_answers (
  id bigint generated always as identity primary key,
  learner_id uuid not null references public.profiles (id) on delete cascade,
  day smallint not null check (day between 1 and 182),
  question text not null check (char_length(question) <= 80),
  choice smallint not null check (choice between 0 and 20),
  correct boolean not null,
  answered_at timestamptz not null default now()
);
create index on public.quiz_answers (learner_id, day);

create table public.journal_entries (
  id bigint generated always as identity primary key,
  learner_id uuid not null references public.profiles (id) on delete cascade,
  day smallint not null check (day between 1 and 182),
  prompt text not null check (char_length(prompt) <= 200),
  body text not null check (char_length(body) between 1 and 8000),
  created_at timestamptz not null default now()
);
create index on public.journal_entries (learner_id, day);

create table public.accounts (
  id bigint generated always as identity primary key,
  learner_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('practice', 'career', 'demo', 'cent')),
  -- A blown account is kept and a new one is added, so the count stays visible.
  attempt smallint not null default 1 check (attempt > 0),
  currency text not null default 'USD' check (currency ~ '^[A-Z]{3}$'),
  start_balance numeric(14, 4) not null check (start_balance > 0),
  balance numeric(14, 4) not null,
  autopsy text check (char_length(autopsy) <= 4000),
  opened_at timestamptz not null default now(),
  closed_at timestamptz,
  unique (learner_id, kind, attempt),
  unique (id, learner_id)
);

-- One go at a chart: the chart itself and every decision made on it. Saturday replays Monday's from here,
-- and the server can work the result out again from it.
create table public.replays (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.profiles (id) on delete cascade,
  day smallint not null check (day between 1 and 182),
  activity text not null check (char_length(activity) <= 80),
  symbol text not null check (char_length(symbol) <= 20),
  source text not null check (source in ('simulated', 'market')),
  chart jsonb not null,
  setup jsonb not null,
  decisions jsonb not null default '[]',
  created_at timestamptz not null default now(),
  finished_at timestamptz,
  unique (id, learner_id)
);
create index on public.replays (learner_id, day);

create table public.trades (
  id bigint generated always as identity primary key,
  learner_id uuid not null references public.profiles (id) on delete cascade,
  replay_id uuid,
  account_id bigint,
  trade_key text not null check (char_length(trade_key) <= 40),
  side text not null check (side in ('buy', 'sell')),
  lots numeric(12, 4) not null check (lots > 0),
  net numeric(14, 4) not null,
  score smallint not null check (score between 0 and 100),
  checks jsonb not null,
  -- Everything the engine reported: plan, fills and costs.
  detail jsonb not null,
  created_at timestamptz not null default now(),
  unique (replay_id, trade_key),
  -- A trade can only point at its own learner's replay and account.
  foreign key (replay_id, learner_id) references public.replays (id, learner_id) on delete cascade,
  foreign key (account_id, learner_id) references public.accounts (id, learner_id) on delete cascade
);
create index on public.trades (learner_id, created_at);
create index on public.trades (account_id);

-- Encrypted AI keys. Only the server can see this table exists.
create table public.app_settings (
  name text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Row rules on everything. A table with rules on and no policy lets nobody in.
alter table public.profiles enable row level security;
alter table public.sessions enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.journal_entries enable row level security;
alter table public.accounts enable row level security;
alter table public.replays enable row level security;
alter table public.trades enable row level security;
alter table public.app_settings enable row level security;

-- Start from no access, whatever the project's defaults are, then hand out only what's needed.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
grant select on public.profiles, public.sessions, public.quiz_answers, public.journal_entries,
  public.accounts, public.replays, public.trades to authenticated;
grant update (display_name, trophy) on public.profiles to authenticated;
grant insert, update on public.sessions to authenticated;
grant insert on public.quiz_answers to authenticated;
grant insert on public.journal_entries to authenticated;
grant update (body) on public.journal_entries to authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

create policy "learners read both" on public.profiles for select to authenticated using ((select private.is_learner()));
create policy "learners read both" on public.sessions for select to authenticated using ((select private.is_learner()));
create policy "learners read both" on public.quiz_answers for select to authenticated using ((select private.is_learner()));
create policy "learners read both" on public.journal_entries for select to authenticated using ((select private.is_learner()));
create policy "learners read both" on public.accounts for select to authenticated using ((select private.is_learner()));
create policy "learners read both" on public.replays for select to authenticated using ((select private.is_learner()));
create policy "learners read both" on public.trades for select to authenticated using ((select private.is_learner()));

create policy "change your own" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "add your own" on public.sessions for insert to authenticated with check (learner_id = (select auth.uid()));
create policy "change your own" on public.sessions for update to authenticated
  using (learner_id = (select auth.uid())) with check (learner_id = (select auth.uid()));
create policy "add your own" on public.quiz_answers for insert to authenticated with check (learner_id = (select auth.uid()));
create policy "add your own" on public.journal_entries for insert to authenticated with check (learner_id = (select auth.uid()));
create policy "change your own" on public.journal_entries for update to authenticated
  using (learner_id = (select auth.uid())) with check (learner_id = (select auth.uid()));
