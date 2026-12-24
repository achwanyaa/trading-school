-- The two learners study together on one shared sign-in. Profiles are who did what inside it.
-- The course login can read everything and save progress for either profile.
-- Scores, balances, trades and replays are still written by the server alone.

create table public.course_login (
  only_one boolean primary key default true check (only_one),
  user_id uuid not null unique references auth.users (id) on delete cascade
);
alter table public.course_login enable row level security;
revoke all on public.course_login from anon, authenticated;
grant all on public.course_login to service_role;

-- The policies that use this function keep working under its new name.
alter function private.is_learner() rename to is_course_login;
create or replace function private.is_course_login() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.course_login where user_id = (select auth.uid()));
$$;

-- Profiles no longer belong to a login, so replacing the login never deletes anyone's progress.
alter table public.profiles drop constraint profiles_id_fkey;
alter table public.profiles alter column id set default gen_random_uuid();
alter table public.profiles drop column is_owner;

drop policy "change your own" on public.profiles;
drop policy "add your own" on public.sessions;
drop policy "change your own" on public.sessions;
drop policy "add your own" on public.quiz_answers;
drop policy "add your own" on public.journal_entries;
drop policy "change your own" on public.journal_entries;
create policy "course login changes" on public.profiles for update to authenticated
  using ((select private.is_course_login())) with check ((select private.is_course_login()));
create policy "course login adds" on public.sessions for insert to authenticated with check ((select private.is_course_login()));
create policy "course login changes" on public.sessions for update to authenticated
  using ((select private.is_course_login())) with check ((select private.is_course_login()));
create policy "course login adds" on public.quiz_answers for insert to authenticated with check ((select private.is_course_login()));
create policy "course login adds" on public.journal_entries for insert to authenticated with check ((select private.is_course_login()));
create policy "course login changes" on public.journal_entries for update to authenticated
  using ((select private.is_course_login())) with check ((select private.is_course_login()));

-- Average decision score for each profile. Money is left out on purpose. It follows the reader's own access rules.
create view public.trade_scores with (security_invoker = true) as
  select learner_id, round(avg(score))::int as average, count(*)::int as trades from public.trades group by learner_id;
revoke all on public.trade_scores from anon, authenticated;
grant select on public.trade_scores to authenticated, service_role;
