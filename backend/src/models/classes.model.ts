import { pool } from "../db";

export const createClass = async (
  name: string,
  levelId: number,
  teacherId: number
) => {
  const result = await pool.query(
    `
    WITH new_class AS (
      INSERT INTO classes (name, level_id, teacher_id)
      VALUES ($1, $2, $3)
      RETURNING id, name, level_id, teacher_id
    )
    SELECT
      nc.id,
      nc.name,
      l.name AS "levelName",
      t.name AS "teacherName"
    FROM new_class nc
    JOIN levels l ON nc.level_id = l.id
    JOIN teachers t ON nc.teacher_id = t.id
    `,
    [name, levelId, teacherId]
  );

  return result.rows[0];
};

export const getClasses = async () => {
  const result = await pool.query(`
    SELECT
      c.id,
      c.name,
      l.name AS "levelName",
      t.name AS "teacherName",
      s.name AS "subjectName"
    FROM classes c
    JOIN levels l ON c.level_id = l.id
    JOIN teachers t ON c.teacher_id = t.id
    JOIN subjects s ON t.subject_id = s.id
    ORDER BY c.id ASC
  `);

  return result.rows;
};