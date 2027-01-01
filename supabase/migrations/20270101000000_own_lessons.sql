-- Someone who learns alone gets their own copy of each day's lesson. 'all' is the shared one.
-- Safe to run while a lesson is open: everything saved so far stays in the shared one.
alter table public.lesson_progress add column room text not null default 'all' check (room in ('all', 'a', 'b', 'c'));
alter table public.lesson_progress drop constraint lesson_progress_pkey;
alter table public.lesson_progress add primary key (day, trial, room);

-- The same function with a room added. Leaving the room out still means the shared lesson.
drop function public.save_lesson(smallint, boolean, smallint, integer, boolean, jsonb, integer, uuid, bigint);
create function public.save_lesson(p_day smallint, p_trial boolean, p_beat smallint, p_left_ms integer, p_running boolean, p_state jsonb, p_version integer, p_writer uuid, p_seq bigint, p_room text default 'all')
returns table (version integer) language sql set search_path = '' as $$
  insert into public.lesson_progress as l (day, trial, room, beat, left_ms, running_since, state, writer, seq)
  values (p_day, p_trial, p_room, p_beat, p_left_ms, case when p_running then now() end, p_state, p_writer, p_seq)
  on conflict (day, trial, room) do update set beat = excluded.beat, left_ms = excluded.left_ms, running_since = excluded.running_since,
    state = excluded.state, version = l.version + 1, writer = excluded.writer, seq = excluded.seq, updated_at = now()
  where (l.writer = excluded.writer and l.seq < excluded.seq) or (l.writer <> excluded.writer and l.version = p_version)
  returning l.version;
$$;
revoke all on function public.save_lesson from public, anon;
grant execute on function public.save_lesson to authenticated, service_role;
