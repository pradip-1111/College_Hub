-- Check file URLs in materials table
select id, title, type, file_url from materials order by created_at desc limit 5;

-- Check if files exist in storage.objects
select id, bucket_id, name, owner, created_at, metadata 
from storage.objects 
where bucket_id = 'materials' 
order by created_at desc limit 5;

-- Check bucket configuration
select id, name, public, created_at from storage.buckets where id = 'materials';
