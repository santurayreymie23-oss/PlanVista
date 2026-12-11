-- PlanVista Database Schema & Row Level Security (RLS)
-- Run this in your Supabase SQL Editor.

-- 1. Profiles table (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  role text not null default 'individual' check (role in ('planner', 'individual')),
  company_name text default '',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Automatically create profile row on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role, company_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'role', 'individual'),
    coalesce(new.raw_user_meta_data ->> 'company_name', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Event Projects table
create table if not exists public.event_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  event_type text not null default 'Wedding',
  event_date date,
  venue_name text default '',
  theme text default '',
  furniture_notes text default '',
  floral_notes text default '',
  lighting_notes text default '',
  venue_image_path text,
  status text not null default 'Planning' check (status in ('Planning', 'In Review', 'Ready')),
  created_at timestamptz not null default now()
);

alter table public.event_projects enable row level security;

create policy "Users can view own event projects"
  on public.event_projects for select
  using (auth.uid() = user_id);

create policy "Users can create own event projects"
  on public.event_projects for insert
  with check (auth.uid() = user_id);

create policy "Users can update own event projects"
  on public.event_projects for update
  using (auth.uid() = user_id);

create policy "Users can delete own event projects"
  on public.event_projects for delete
  using (auth.uid() = user_id);

-- 3. Contact Inquiries table (public insert-only)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  audience_type text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;

create policy "Anyone can submit contact inquiry"
  on public.contact_inquiries for insert
  with check (true);

-- 4. Private Storage Bucket for Venue Uploads
insert into storage.buckets (id, name, public)
values ('venue-uploads', 'venue-uploads', false)
on conflict (id) do nothing;

create policy "Users can upload to own folder"
  on storage.objects for insert
  with check (
    bucket_id = 'venue-uploads'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can view own venue uploads"
  on storage.objects for select
  using (
    bucket_id = 'venue-uploads'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can delete own venue uploads"
  on storage.objects for delete
  using (
    bucket_id = 'venue-uploads'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
