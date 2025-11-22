-- 1. Allow subject_id to be null in materials table (for Resumes)
ALTER TABLE public.materials ALTER COLUMN subject_id DROP NOT NULL;

-- 2. Allow authenticated users to create new subjects
-- Enable RLS on subjects if not already enabled (it likely is)
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;

-- Policy to allow authenticated users to insert subjects
DROP POLICY IF EXISTS "Authenticated users can create subjects" ON public.subjects;
CREATE POLICY "Authenticated users can create subjects"
  ON public.subjects FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy to allow everyone to view subjects (likely exists, but ensuring it)
DROP POLICY IF EXISTS "Public can view subjects" ON public.subjects;
CREATE POLICY "Public can view subjects"
  ON public.subjects FOR SELECT
  USING (true);
