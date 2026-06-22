-- -- Clear old data first
-- DELETE FROM classes;
-- DELETE FROM teachers;
-- DELETE FROM subjects;
-- DELETE FROM levels;

-- -- Reset ID counter if using PostgreSQL SERIAL
-- ALTER SEQUENCE classes_id RESTART WITH 1;
-- ALTER SEQUENCE teachers_id RESTART WITH 1;
-- ALTER SEQUENCE subjects_id RESTART WITH 1;
-- ALTER SEQUENCE levels_id RESTART WITH 1;

-- Seed level table
INSERT INTO levels (name)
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