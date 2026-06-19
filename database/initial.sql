-- Clear old data first
-- DELETE FROM class;
-- DELETE FROM teacher;
DELETE FROM subject;
DELETE FROM level;

-- Reset ID counter if using PostgreSQL SERIAL
-- ALTER SEQUENCE class_id_seq RESTART WITH 1;
-- ALTER SEQUENCE teacher_id_seq RESTART WITH 1;
ALTER SEQUENCE subject_id_seq RESTART WITH 1;
ALTER SEQUENCE level_id_seq RESTART WITH 1;

-- Seed level table
INSERT INTO level (name)
VALUES
  ('Primary 1'),
  ('Primary 2'),
  ('Primary 3'),
  ('Primary 4'),
  ('Primary 5'),
  ('Primary 6');

-- Seed subjects table
INSERT INTO subjects (name)
VALUES
  ('English'),
  ('Mother Tongue Language'),
  ('Mathematics'),
  ('Science'),
  ('Art'),
  ('Music'),
  ('Physical Education'),
  ('Social Studies'),
  ('Character and Citizenship Education');

-- -- Seed teacher table
-- INSERT INTO teacher (name, subject_id, email, contact_number)
-- VALUES
--   ('John Tan', 1, 'john.tan@example.com', '91234567'),
--   ('Mary Lim', 2, 'mary.lim@example.com', '92345678'),
--   ('David Lee', 3, 'david.lee@example.com', '93456789'),
--   ('Sarah Wong', 4, 'sarah.wong@example.com', '94567890');

-- -- Seed class table
-- INSERT INTO class (name, level_id, teacher_id)
-- VALUES
--   ('Primary 1A', 1, 1),
--   ('Primary 2A', 2, 2),
--   ('Primary 3A', 3, 3),
--   ('Primary 4A', 4, 4);