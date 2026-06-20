import { pool } from "../db";

export const getSubjects = async () => {
  const result = await pool.query(`
    SELECT id, name
    FROM subjects
    ORDER BY id ASC
  `);

  return result.rows;
};