-- Run in Supabase SQL Editor when you're ready to persist profiles.
-- Auth users already live in auth.users; this mirrors app profile data.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  seeker_type text check (seeker_type in ('has_place', 'looking')),
  display_name text,
  age int,
  work text,
  sunday_prompt text,
  personality jsonb default '{}'::jsonb,
  logistics jsonb default '{}'::jsonb,
  photo_urls text[] default '{}',
  email_consent boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Discover can read other completed profiles (emails stay app-gated until match).
create policy "Authenticated users can browse profiles"
  on public.profiles for select
  to authenticated
  using (email_consent = true);
