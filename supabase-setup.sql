create table if not exists public.participants (
  id bigint primary key,
  display_order integer not null unique,
  name text not null,
  has_replied boolean not null default false,
  from_club boolean not null default false,
  is_race boolean not null default false,
  club_kayaks integer not null default 0,
  has_car boolean not null default false,
  car_people integer not null default 0,
  car_kayaks integer not null default 0,
  notes text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.participants enable row level security;

drop policy if exists "participants are readable by everyone" on public.participants;
create policy "participants are readable by everyone"
on public.participants
for select
to anon
using (true);

drop policy if exists "participants are editable by everyone" on public.participants;
create policy "participants are editable by everyone"
on public.participants
for update
to anon
using (true)
with check (true);

insert into public.participants (
  id, display_order, name, has_replied, from_club, is_race, club_kayaks, has_car, car_people, car_kayaks, notes
)
values
  (1, 1, 'Pante', false, false, false, 0, false, 0, 0, ''),
  (2, 2, 'Marco stagista', false, false, false, 0, false, 0, 0, ''),
  (3, 3, 'Marta', true, true, false, 0, false, 0, 0, ''),
  (4, 4, 'FraZanchi', false, false, false, 0, false, 0, 0, ''),
  (5, 5, 'Sara', true, true, false, 1, false, 0, 0, ''),
  (6, 6, 'Crazy', true, false, true, 0, false, 0, 0, ''),
  (7, 7, 'Paolo', false, false, false, 0, false, 0, 0, ''),
  (8, 8, 'JC', true, true, false, 0, true, 5, 4, ''),
  (9, 9, 'Matteo R', true, true, false, 1, false, 0, 0, ''),
  (10, 10, 'Luigi', true, true, false, 1, true, 3, 3, ''),
  (11, 11, 'Ale Gorla', true, false, true, 0, false, 0, 0, ''),
  (12, 12, 'Ciocca', true, true, false, 0, true, 5, 4, ''),
  (13, 13, 'ET', true, true, false, 0, true, 5, 4, ''),
  (14, 14, 'Mauro', false, false, false, 0, false, 0, 0, ''),
  (15, 15, 'Silva the PRESIDENT', false, false, false, 0, false, 0, 0, ''),
  (16, 16, 'Fabietto', false, false, false, 0, false, 0, 0, ''),
  (17, 17, 'Monica', false, false, false, 0, false, 0, 0, ''),
  (18, 18, 'Matteo A', true, true, false, 0, true, 4, 4, ''),
  (19, 19, 'Giuseppe', true, true, false, 0, true, 4, 4, '0 bidoni'),
  (20, 20, 'Max', true, true, false, 1, true, 2, 2, ''),
  (21, 21, 'Claudia', true, true, false, 1, false, 0, 0, ''),
  (22, 22, 'Roberto Roma', true, true, false, 0, true, 2, 1, ''),
  (23, 23, 'Annette', false, false, false, 0, false, 0, 0, ''),
  (24, 24, 'Lambez', false, false, false, 0, false, 0, 0, ''),
  (25, 25, 'Doc', false, false, false, 0, false, 0, 0, ''),
  (26, 26, 'Ale Rouge', false, false, false, 0, false, 0, 0, ''),
  (27, 27, 'RichiZ', false, false, false, 0, false, 0, 0, ''),
  (28, 28, 'Fabione', true, true, false, 0, true, 4, 4, ''),
  (29, 29, 'dottora X2', true, false, false, 0, false, 0, 0, 'x2'),
  (30, 30, 'Tommaso', false, false, false, 0, false, 0, 0, '')
on conflict (id) do update
set
  display_order = excluded.display_order,
  name = excluded.name,
  has_replied = excluded.has_replied,
  from_club = excluded.from_club,
  is_race = excluded.is_race,
  club_kayaks = excluded.club_kayaks,
  has_car = excluded.has_car,
  car_people = excluded.car_people,
  car_kayaks = excluded.car_kayaks,
  notes = excluded.notes,
  updated_at = now();
