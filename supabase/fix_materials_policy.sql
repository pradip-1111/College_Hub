-- Enable RLS on materials table
alter table materials enable row level security;

-- Drop existing policy if it exists to avoid errors
drop policy if exists "Materials are viewable by everyone" on materials;

-- Create the policy to allow everyone to view materials
create policy "Materials are viewable by everyone" 
on materials for select 
using (true);

-- Verify data exists (this will show up in the results pane when you run it)
select count(*) as total_materials from materials;
