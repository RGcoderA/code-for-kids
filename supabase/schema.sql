-- Code for Kids — Supabase / PostgreSQL schema
-- Run in the Supabase SQL editor. Enable Email auth in Authentication settings.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  role text not null default 'student' check (role in ('student', 'parent', 'teacher')),
  age_group text not null default '10-12' check (age_group in ('7-9', '10-12', '13-15')),
  xp integer not null default 0,
  coins integer not null default 0,
  streak integer not null default 0,
  last_active_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id text primary key,
  title text not null,
  description text not null,
  level integer not null
);

create table if not exists public.lessons (
  id text primary key,
  course_id text not null references public.courses (id) on delete cascade,
  title text not null,
  content text not null,
  lesson_order integer not null
);

create table if not exists public.challenges (
  id text primary key,
  lesson_id text references public.lessons (id) on delete set null,
  title text not null,
  instructions text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  evaluation_config jsonb not null default '{}'::jsonb
);

create table if not exists public.student_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  lesson_id text not null references public.lessons (id) on delete cascade,
  status text not null check (status in ('locked', 'available', 'in_progress', 'completed')),
  score integer not null default 0,
  completed_at timestamptz,
  unique (user_id, lesson_id)
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  workspace_json jsonb not null default '{}'::jsonb,
  python_code text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.achievements (
  id text primary key,
  name text not null,
  description text not null,
  xp_reward integer not null default 0
);

create table if not exists public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  achievement_id text not null references public.achievements (id) on delete cascade,
  earned_at timestamptz not null default now(),
  unique (user_id, achievement_id)
);

create table if not exists public.xp_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  points integer not null,
  reason text not null,
  created_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, role, age_group)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'student'),
    coalesce(new.raw_user_meta_data->>'age_group', '10-12')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.student_progress enable row level security;
alter table public.projects enable row level security;
alter table public.user_achievements enable row level security;
alter table public.xp_transactions enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.challenges enable row level security;
alter table public.achievements enable row level security;

-- Profiles: students see/update self; parents/teachers can read linked students later
create policy "Profiles are readable by owner"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Profiles are updatable by owner"
  on public.profiles for update
  using (auth.uid() = id);

-- Curriculum tables are readable by authenticated users
create policy "Courses are readable"
  on public.courses for select to authenticated using (true);

create policy "Lessons are readable"
  on public.lessons for select to authenticated using (true);

create policy "Challenges are readable"
  on public.challenges for select to authenticated using (true);

create policy "Achievements are readable"
  on public.achievements for select to authenticated using (true);

-- Student-owned rows
create policy "Progress select own"
  on public.student_progress for select using (auth.uid() = user_id);
create policy "Progress insert own"
  on public.student_progress for insert with check (auth.uid() = user_id);
create policy "Progress update own"
  on public.student_progress for update using (auth.uid() = user_id);

create policy "Projects select own"
  on public.projects for select using (auth.uid() = user_id);
create policy "Projects insert own"
  on public.projects for insert with check (auth.uid() = user_id);
create policy "Projects update own"
  on public.projects for update using (auth.uid() = user_id);
create policy "Projects delete own"
  on public.projects for delete using (auth.uid() = user_id);

create policy "User achievements select own"
  on public.user_achievements for select using (auth.uid() = user_id);
create policy "User achievements insert own"
  on public.user_achievements for insert with check (auth.uid() = user_id);

create policy "XP select own"
  on public.xp_transactions for select using (auth.uid() = user_id);
create policy "XP insert own"
  on public.xp_transactions for insert with check (auth.uid() = user_id);
