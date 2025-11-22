-- Create the storage bucket 'materials'
insert into storage.buckets (id, name, public)
values ('materials', 'materials', true);

-- Policy to allow public access to view files
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'materials' );

-- Policy to allow authenticated users to upload files
create policy "Authenticated users can upload"
  on storage.objects for insert
  with check ( bucket_id = 'materials' and auth.role() = 'authenticated' );

-- Policy to allow users to delete their own files (optional but good)
create policy "Users can delete own files"
  on storage.objects for delete
  using ( bucket_id = 'materials' and auth.uid() = owner );
