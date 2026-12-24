-- One shared lesson per day: the clock, the place reached and every answer so far, so a refresh loses nothing.
create table public.lesson_progress (
  day smallint not null check (day between 1 and 182),
  -- A run from before the course starts. It never counts towards anything.
  trial boolean not null default false,
  beat smallint not null default 0 check (beat between 0 and 30),
  left_ms integer not null check (left_ms between 0 and 7200000),
  -- Null means the clock is paused. Otherwise left_ms was right at this moment.
  running_since timestamptz,
  state jsonb not null default '{}' check (pg_column_size(state) < 400000),
  version integer not null default 1,
  -- Which open page saved last, and its own save number, so two laptops can't quietly overwrite each other.
  writer uuid not null,
  seq bigint not null,
  updated_at timestamptz not null default now(),
  primary key (day, trial)
);
alter table public.lesson_progress enable row level security;
revoke all on public.lesson_progress from anon, authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant all on public.lesson_progress to service_role;
create policy "course login reads" on public.lesson_progress for select to authenticated using ((select private.is_course_login()));
create policy "course login adds" on public.lesson_progress for insert to authenticated with check ((select private.is_course_login()));
create policy "course login changes" on public.lesson_progress for update to authenticated
  using ((select private.is_course_login())) with check ((select private.is_course_login()));

-- Saves only if nobody else has saved since this page last looked. Returns no row when another page got there first.
create function public.save_lesson(p_day smallint, p_trial boolean, p_beat smallint, p_left_ms integer, p_running boolean, p_state jsonb, p_version integer, p_writer uuid, p_seq bigint)
returns table (version integer) language sql set search_path = '' as $$
  insert into public.lesson_progress as l (day, trial, beat, left_ms, running_since, state, writer, seq)
  values (p_day, p_trial, p_beat, p_left_ms, case when p_running then now() end, p_state, p_writer, p_seq)
  on conflict (day, trial) do update set beat = excluded.beat, left_ms = excluded.left_ms, running_since = excluded.running_since,
    state = excluded.state, version = l.version + 1, writer = excluded.writer, seq = excluded.seq, updated_at = now()
  where (l.writer = excluded.writer and l.seq < excluded.seq) or (l.writer <> excluded.writer and l.version = p_version)
  returning l.version;
$$;
revoke all on function public.save_lesson from public, anon;
grant execute on function public.save_lesson to authenticated, service_role;

-- Sessions now only record who finished which day.
alter table public.sessions drop column beat, drop column beat_left_ms, drop column running_since, drop column state;

-- Finishing twice can't record the same answer twice.
alter table public.quiz_answers add constraint quiz_answers_once unique (learner_id, day, question);
alter table public.journal_entries add constraint journal_entries_once unique (learner_id, day, prompt);

-- A replay played together belongs to neither learner. Its trades still belong to whoever made them.
alter table public.trades drop constraint trades_replay_id_learner_id_fkey;
alter table public.trades add constraint trades_replay_id_fkey foreign key (replay_id) references public.replays (id) on delete cascade;
alter table public.replays alter column learner_id drop not null;
-- Each replay can be handed in once, so nobody can keep retrying for a better score.
alter table public.replays add constraint replays_once unique nulls not distinct (day, activity, learner_id);

-- Records a finished lesson in one go: everything lands, or nothing does. The server works out every score first.
create function public.finish_lesson(p_day smallint, p_learners uuid[], p_answers jsonb, p_journal jsonb, p_replays jsonb, p_trades jsonb)
returns void language plpgsql set search_path = '' as $$
declare finished integer;
begin
  insert into public.sessions as s (learner_id, day, finished_at) select l, p_day, now() from unnest(p_learners) l
    on conflict (learner_id, day) do update set finished_at = now() where s.finished_at is null;
  get diagnostics finished = row_count;
  if finished <> cardinality(p_learners) then raise exception 'already finished'; end if;
  insert into public.quiz_answers (learner_id, day, question, choice, correct)
    select learner_id, p_day, question, choice, correct
    from jsonb_to_recordset(p_answers) as x (learner_id uuid, question text, choice smallint, correct boolean);
  insert into public.journal_entries (learner_id, day, prompt, body)
    select learner_id, p_day, prompt, body from jsonb_to_recordset(p_journal) as x (learner_id uuid, prompt text, body text);
  insert into public.replays (id, learner_id, day, activity, symbol, source, chart, setup, decisions, finished_at)
    select id, learner_id, p_day, activity, symbol, source, chart, setup, decisions, now()
    from jsonb_to_recordset(p_replays) as x (id uuid, learner_id uuid, activity text, symbol text, source text, chart jsonb, setup jsonb, decisions jsonb);
  insert into public.trades (learner_id, replay_id, trade_key, side, lots, net, score, checks, detail)
    select learner_id, replay_id, trade_key, side, lots, net, score, checks, detail
    from jsonb_to_recordset(p_trades) as x (learner_id uuid, replay_id uuid, trade_key text, side text, lots numeric, net numeric, score smallint, checks jsonb, detail jsonb);
end $$;
revoke all on function public.finish_lesson from public, anon, authenticated;
grant execute on function public.finish_lesson to service_role;
