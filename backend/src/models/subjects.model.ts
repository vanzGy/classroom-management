import { pool } from "../db";

export const getSubjects = async () => {
  const result = await pool.query(`
    SELECT id, name
    FROM subjects
    ORDER BY id ASC
  `);

  return result.rows;
};

export const findSubjectIdByName = async (name: string) => {
  const result = await pool.query(
    `
    SELECT id
    FROM subjects
    WHERE LOWER(name) = LOWER($1)
    `,
    [name]
  );

  return result.rows[0]?.id;
};
