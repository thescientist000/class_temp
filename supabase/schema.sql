create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 80),
  description text not null check (char_length(description) between 1 and 500),
  service_url text not null check (service_url ~ '^https?://'),
  owner_id uuid not null references auth.users(id) on delete cascade,
  owner_email text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
before update on public.projects
for each row
execute function public.set_updated_at();

drop policy if exists "Anyone can view projects" on public.projects;
create policy "Anyone can view projects"
on public.projects for select
using (true);

drop policy if exists "Students can insert their own projects" on public.projects;
create policy "Students can insert their own projects"
on public.projects for insert
to authenticated
with check (
  auth.uid() = owner_id
  and lower(auth.jwt() ->> 'email') like '%@o.cnu.ac.kr'
  and lower(owner_email) = lower(auth.jwt() ->> 'email')
);

drop policy if exists "Owners can update projects" on public.projects;
create policy "Owners can update projects"
on public.projects for update
to authenticated
using (auth.uid() = owner_id)
with check (
  auth.uid() = owner_id
  and lower(auth.jwt() ->> 'email') like '%@o.cnu.ac.kr'
  and lower(owner_email) = lower(auth.jwt() ->> 'email')
);

drop policy if exists "Owners can delete projects" on public.projects;
create policy "Owners can delete projects"
on public.projects for delete
to authenticated
using (auth.uid() = owner_id);
