-- Room for a third learner.
alter table public.profiles drop constraint profiles_seat_check;
alter table public.profiles add constraint profiles_seat_check check (seat in ('a', 'b', 'c'));
