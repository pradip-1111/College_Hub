-- Inspect materials table
select * from materials order by created_at desc limit 5;

-- Check if subjects exist for the materials
select m.id, m.title, m.subject_id, s.name as subject_name
from materials m
left join subjects s on m.subject_id = s.id;

-- Check if profiles exist for the uploaders
select m.id, m.title, m.uploaded_by, p.full_name
from materials m
left join profiles p on m.uploaded_by = p.id;
