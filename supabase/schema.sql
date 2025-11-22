-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  role text check (role in ('admin', 'student')) default 'student',
  full_name text,
  year_id int,
  branch_id int,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Years table
create table years (
  id serial primary key,
  name text not null unique
);

-- Branches table
create table branches (
  id serial primary key,
  name text not null unique
);

-- Subjects table
create table subjects (
  id serial primary key,
  name text not null,
  year_id int references years(id) on delete cascade,
  branch_id int references branches(id) on delete cascade
);

-- Materials table
create table materials (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  type text check (type in ('pdf', 'ppt', 'video', 'question_bank', 'resume')) not null,
  category text check (category in ('midsem', 'endsem', 'mcq', 'notes', 'syllabus', 'general')) not null,
  subject_id int references subjects(id) on delete cascade,
  file_url text,
  youtube_url text,
  uploaded_by uuid references profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Announcements table
create table announcements (
  id serial primary key,
  title text not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Events table
create table events (
  id serial primary key,
  title text not null,
  date timestamp with time zone not null,
  description text
);

-- Favorites table
create table favorites (
  user_id uuid references profiles(id) on delete cascade,
  material_id uuid references materials(id) on delete cascade,
  primary key (user_id, material_id)
);

-- RLS Policies (Row Level Security)
alter table profiles enable row level security;
alter table years enable row level security;
alter table branches enable row level security;
alter table subjects enable row level security;
alter table materials enable row level security;
alter table announcements enable row level security;
alter table events enable row level security;
alter table favorites enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can insert their own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);

-- Read access for everyone (students and admins)
create policy "Years are viewable by everyone" on years for select using (true);
create policy "Branches are viewable by everyone" on branches for select using (true);
create policy "Subjects are viewable by everyone" on subjects for select using (true);
create policy "Materials are viewable by everyone" on materials for select using (true);
create policy "Announcements are viewable by everyone" on announcements for select using (true);
create policy "Events are viewable by everyone" on events for select using (true);

-- Write access for admins only (we will use a trigger or just check role in app, but RLS is safer)
-- For simplicity in this prototype, we'll assume admin operations are done via service role or we add a policy checking the profile role.
-- Let's add a helper function to check if user is admin
create or replace function is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from profiles
    where id = auth.uid() and role = 'admin'
  );
end;
$$ language plpgsql security definer;

-- Admin write policies
create policy "Admins can insert years" on years for insert with check (is_admin());
create policy "Admins can update years" on years for update using (is_admin());
create policy "Admins can delete years" on years for delete using (is_admin());

create policy "Admins can insert branches" on branches for insert with check (is_admin());
create policy "Admins can update branches" on branches for update using (is_admin());
create policy "Admins can delete branches" on branches for delete using (is_admin());

create policy "Admins can insert subjects" on subjects for insert with check (is_admin());
create policy "Admins can update subjects" on subjects for update using (is_admin());
create policy "Admins can delete subjects" on subjects for delete using (is_admin());

-- MATERIALS POLICIES (UPDATED for Student Uploads)
-- Allow any authenticated user to insert materials
create policy "Authenticated users can insert materials" on materials for insert with check (auth.role() = 'authenticated');
-- Allow users to delete their own materials
create policy "Users can delete their own materials" on materials for delete using (uploaded_by = auth.uid());
-- Allow admins to update/delete any material
create policy "Admins can update materials" on materials for update using (is_admin());
create policy "Admins can delete any material" on materials for delete using (is_admin());

create policy "Admins can insert announcements" on announcements for insert with check (is_admin());
create policy "Admins can update announcements" on announcements for update using (is_admin());
create policy "Admins can delete announcements" on announcements for delete using (is_admin());

create policy "Admins can insert events" on events for insert with check (is_admin());
create policy "Admins can update events" on events for update using (is_admin());
create policy "Admins can delete events" on events for delete using (is_admin());

-- Favorites policies
create policy "Users can view their own favorites" on favorites for select using (auth.uid() = user_id);
create policy "Users can insert their own favorites" on favorites for insert with check (auth.uid() = user_id);
create policy "Users can delete their own favorites" on favorites for delete using (auth.uid() = user_id);

-- Seed data (optional but helpful)
insert into years (name) values ('1st Year'), ('2nd Year'), ('3rd Year'), ('4th Year');
insert into branches (name) values ('CSE'), ('ECE'), ('ME'), ('CE'), ('EE');

-- HELPER: Promote a user to Admin
-- Run this AFTER registering the user.
-- update profiles set role = 'admin' where id = (select id from auth.users where email = 'sarrafpradeep857@gmail.com');
