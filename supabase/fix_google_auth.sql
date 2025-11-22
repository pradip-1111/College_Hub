-- 1. Create profiles table if it doesn't exist
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'student',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable RLS on profiles
alter table public.profiles enable row level security;

-- 3. Create a function to handle new user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'student');
  return new;
end;
$$ language plpgsql security definer;

-- 4. Create a trigger to call the function on new user creation
-- Drop first to avoid duplicates if re-running
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 5. RLS Policies for profiles
-- Allow users to view their own profile
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using ( auth.uid() = id );

-- Allow users to update their own profile
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using ( auth.uid() = id );

-- Allow admins to view all profiles (optional, but good for admin dashboard)
-- Assuming you have a way to identify admins. For now, let's just stick to own profile to be safe.
-- If you need admin access, you'd add a policy like:
-- create policy "Admins can view all profiles" on public.profiles for select using (auth.jwt() ->> 'role' = 'admin'); 
-- OR check the profile role itself if you trust it (recursive policy warning though)

-- 6. Ensure Storage Bucket 'materials' exists and is public
insert into storage.buckets (id, name, public)
values ('materials', 'materials', true)
on conflict (id) do update set public = true;

-- 7. Storage Policies
-- Allow authenticated users to upload
drop policy if exists "Authenticated users can upload materials" on storage.objects;
create policy "Authenticated users can upload materials"
  on storage.objects for insert
  to authenticated
  with check ( bucket_id = 'materials' );

-- Allow everyone to view materials
drop policy if exists "Public can view materials" on storage.objects;
create policy "Public can view materials"
  on storage.objects for select
  to public
  using ( bucket_id = 'materials' );
