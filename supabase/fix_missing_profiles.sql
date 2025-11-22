-- Backfill missing profiles for existing users
-- This will create a profile for any user in auth.users that doesn't have one in public.profiles
insert into public.profiles (id, full_name, role)
select id, 'Student', 'student'
from auth.users
where id not in (select id from public.profiles);
