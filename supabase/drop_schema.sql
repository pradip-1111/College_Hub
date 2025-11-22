-- Drop Policies
drop policy if exists "Public profiles are viewable by everyone" on profiles;
drop policy if exists "Users can insert their own profile" on profiles;
drop policy if exists "Users can update their own profile" on profiles;

drop policy if exists "Years are viewable by everyone" on years;
drop policy if exists "Branches are viewable by everyone" on branches;
drop policy if exists "Subjects are viewable by everyone" on subjects;
drop policy if exists "Materials are viewable by everyone" on materials;
drop policy if exists "Announcements are viewable by everyone" on announcements;
drop policy if exists "Events are viewable by everyone" on events;

drop policy if exists "Admins can insert years" on years;
drop policy if exists "Admins can update years" on years;
drop policy if exists "Admins can delete years" on years;

drop policy if exists "Admins can insert branches" on branches;
drop policy if exists "Admins can update branches" on branches;
drop policy if exists "Admins can delete branches" on branches;

drop policy if exists "Admins can insert subjects" on subjects;
drop policy if exists "Admins can update subjects" on subjects;
drop policy if exists "Admins can delete subjects" on subjects;

drop policy if exists "Admins can insert materials" on materials;
drop policy if exists "Admins can update materials" on materials;
drop policy if exists "Admins can delete materials" on materials;

drop policy if exists "Admins can insert announcements" on announcements;
drop policy if exists "Admins can update announcements" on announcements;
drop policy if exists "Admins can delete announcements" on announcements;

drop policy if exists "Admins can insert events" on events;
drop policy if exists "Admins can update events" on events;
drop policy if exists "Admins can delete events" on events;

drop policy if exists "Users can view their own favorites" on favorites;
drop policy if exists "Users can insert their own favorites" on favorites;
drop policy if exists "Users can delete their own favorites" on favorites;

-- Drop Tables (Order matters due to foreign keys)
drop table if exists favorites;
drop table if exists events;
drop table if exists announcements;
drop table if exists materials;
drop table if exists subjects;
drop table if exists branches;
drop table if exists years;
drop table if exists profiles;

-- Drop Functions
drop function if exists is_admin;
