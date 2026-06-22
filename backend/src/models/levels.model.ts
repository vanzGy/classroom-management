import { pool } from "../db";

export const getLevels = async () => {
  const result = await pool.query(`
    SELECT id, name
    FROM levels
    ORDER BY id ASC
  `);

  return result.rows;
};

export const findLevelIdByName = async (name: string) => {
  const result = await pool.query(
    `
    SELECT id
    FROM levels
    WHERE LOWER(name) = LOWER($1)
    `,
    [name]
  );

  return result.rows[0]?.id;
};
