import { pool } from "../db";

export const getLevels = async () => {
  const result = await pool.query(`
    SELECT id, name
    FROM levels
    ORDER BY id ASC
  `);

  return result.rows;
};