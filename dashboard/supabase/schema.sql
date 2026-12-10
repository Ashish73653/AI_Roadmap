-- Run this in your Supabase SQL Editor to set up cloud sync for your AI Roadmap Dashboard.

-- 1. User roadmap state (completed topics, project stages, DSA days, daily goal)
create table if not exists public.roadmap_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  completed_items jsonb not null default '{}'::jsonb,
  project_stages jsonb not null default '{}'::jsonb,
  dsa_days jsonb not null default '{}'::jsonb,
  daily_goal_minutes integer not null default 60,
  planner_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.roadmap_state enable row level security;

create policy "Users can read own roadmap_state"
  on public.roadmap_state for select
  using (auth.uid() = user_id);

create policy "Users can insert own roadmap_state"
  on public.roadmap_state for insert
  with check (auth.uid() = user_id);

create policy "Users can update own roadmap_state"
  on public.roadmap_state for update
  using (auth.uid() = user_id);

-- 2. Daily learning log entries
create table if not exists public.learning_logs (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  date text not null,
  part_number integer not null,
  part_label text not null,
  summary text not null,
  minutes integer not null default 0,
  link text,
  commit_msg text,
  created_at timestamptz not null default now()
);

alter table public.learning_logs enable row level security;

create policy "Users can read own learning_logs"
  on public.learning_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert own learning_logs"
  on public.learning_logs for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own learning_logs"
  on public.learning_logs for delete
  using (auth.uid() = user_id);
