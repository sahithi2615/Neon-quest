-- Run this whole script in Supabase SQL Editor.
create table if not exists public.game_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  game_key text not null,
  best_score integer not null default 0,
  last_score integer not null default 0,
  plays integer not null default 0,
  xp integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, game_key)
);
alter table public.game_progress enable row level security;
drop policy if exists "Players can read own progress" on public.game_progress;
create policy "Players can read own progress" on public.game_progress for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Players can insert own progress" on public.game_progress;
create policy "Players can insert own progress" on public.game_progress for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Players can update own progress" on public.game_progress;
create policy "Players can update own progress" on public.game_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Per-level completion records. Run this updated schema in Supabase SQL Editor.
create table if not exists public.game_level_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  game_key text not null,
  level_no integer not null check (level_no between 1 and 20),
  best_score integer not null default 0,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, game_key, level_no)
);
alter table public.game_level_progress enable row level security;
drop policy if exists "Players can read own level progress" on public.game_level_progress;
create policy "Players can read own level progress" on public.game_level_progress for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Players can insert own level progress" on public.game_level_progress;
create policy "Players can insert own level progress" on public.game_level_progress for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Players can update own level progress" on public.game_level_progress;
create policy "Players can update own level progress" on public.game_level_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
