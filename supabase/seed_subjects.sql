-- 1st Year (Common for most, but adding to all for safety)
DO $$
DECLARE
  y1 int; y2 int; y3 int; y4 int;
  cse int; ece int; me int; ce int; ee int;
BEGIN
  SELECT id INTO y1 FROM years WHERE name = '1st Year';
  SELECT id INTO y2 FROM years WHERE name = '2nd Year';
  SELECT id INTO y3 FROM years WHERE name = '3rd Year';
  SELECT id INTO y4 FROM years WHERE name = '4th Year';

  SELECT id INTO cse FROM branches WHERE name = 'CSE';
  SELECT id INTO ece FROM branches WHERE name = 'ECE';
  SELECT id INTO me FROM branches WHERE name = 'ME';
  SELECT id INTO ce FROM branches WHERE name = 'CE';
  SELECT id INTO ee FROM branches WHERE name = 'EE';

  -- CSE Subjects
  INSERT INTO subjects (name, year_id, branch_id) VALUES
  ('Engineering Mathematics I', y1, cse),
  ('Engineering Physics', y1, cse),
  ('Programming for Problem Solving', y1, cse),
  ('Data Structures', y2, cse),
  ('Computer Organization & Architecture', y2, cse),
  ('Discrete Mathematics', y2, cse),
  ('Operating Systems', y3, cse),
  ('Database Management Systems', y3, cse),
  ('Computer Networks', y3, cse),
  ('Compiler Design', y4, cse),
  ('Artificial Intelligence', y4, cse),
  ('Cloud Computing', y4, cse);

  -- ECE Subjects
  INSERT INTO subjects (name, year_id, branch_id) VALUES
  ('Engineering Mathematics I', y1, ece),
  ('Basic Electronics', y1, ece),
  ('Network Theory', y2, ece),
  ('Signals and Systems', y2, ece),
  ('Analog Circuits', y2, ece),
  ('Digital Electronics', y3, ece),
  ('Control Systems', y3, ece),
  ('Microprocessors', y3, ece),
  ('VLSI Design', y4, ece),
  ('Wireless Communication', y4, ece);

  -- ME Subjects
  INSERT INTO subjects (name, year_id, branch_id) VALUES
  ('Engineering Mathematics I', y1, me),
  ('Engineering Mechanics', y1, me),
  ('Thermodynamics', y2, me),
  ('Fluid Mechanics', y2, me),
  ('Strength of Materials', y2, me),
  ('Manufacturing Processes', y3, me),
  ('Heat Transfer', y3, me),
  ('Theory of Machines', y3, me),
  ('Automobile Engineering', y4, me),
  ('Power Plant Engineering', y4, me);

  -- CE Subjects
  INSERT INTO subjects (name, year_id, branch_id) VALUES
  ('Engineering Mathematics I', y1, ce),
  ('Engineering Mechanics', y1, ce),
  ('Surveying', y2, ce),
  ('Solid Mechanics', y2, ce),
  ('Fluid Mechanics', y2, ce),
  ('Structural Analysis', y3, ce),
  ('Geotechnical Engineering', y3, ce),
  ('Transportation Engineering', y3, ce),
  ('Construction Management', y4, ce),
  ('Environmental Engineering', y4, ce);

  -- EE Subjects
  INSERT INTO subjects (name, year_id, branch_id) VALUES
  ('Engineering Mathematics I', y1, ee),
  ('Basic Electrical Engineering', y1, ee),
  ('Electrical Circuit Analysis', y2, ee),
  ('Electrical Machines I', y2, ee),
  ('Electromagnetic Fields', y2, ee),
  ('Power Systems I', y3, ee),
  ('Control Systems', y3, ee),
  ('Power Electronics', y3, ee),
  ('Switchgear and Protection', y4, ee),
  ('High Voltage Engineering', y4, ee);

END $$;
