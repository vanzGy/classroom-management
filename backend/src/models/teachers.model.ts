import { pool } from "../db";

export const createTeacher = async (
  name: string,
  email: string,
  contactNumber: string,
  subjectId: number,
) => {
  const result = await pool.query(
    `
    WITH new_teacher AS (
      INSERT INTO teachers (name, email, contact_number, subject_id)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, email, contact_number, subject_id
    )
    SELECT
      nt.id,
      nt.name,
      nt.email,
      nt.contact_number AS "contactNumber",
      s.name AS "subject"
    FROM new_teacher nt
    JOIN subjects s ON nt.subject_id = s.id
    `,
    [name, email, contactNumber, subjectId],
  );

  return result.rows[0];
};

export const editTeacher = async (
  id: string,
  name: string,
  email: string,
  contactNumber: string,
  subjectId: number,
) => {
  const result = await pool.query(
    `
    WITH new_teacher AS (
      UPDATE teachers
      SET
        name = $1,
        email = $2,
        contact_number = $3,
        subject_id = $4
      WHERE id = $5
      RETURNING id, name, email, contact_number, subject_id
    )
    SELECT
      nt.id,
      nt.name,
      nt.email,
      nt.contact_number AS "contactNumber",
      s.name AS "subject"
    FROM new_teacher nt
    JOIN subjects s ON nt.subject_id = s.id
    `,
    [name, email, contactNumber, subjectId, id],
  );

  return result.rows[0];
};

export const duplicateEmail = async (email: string, id: string) => {
  const result = await pool.query(
    `
    SELECT id
    FROM teachers
    WHERE LOWER(email) = LOWER($1)
    AND id != $2
    `,
    [email, id],
  );

  return result.rows[0]?.id;
};

export const duplicateNumber = async (number: string, id: string) => {
  const result = await pool.query(
    `
    SELECT id
    FROM teachers
    WHERE contact_number = LOWER($1)
    AND id != $2
    `,
    [number, id],
  );

  return result.rows[0]?.id;
};

export const findTeacherIdByEmail = async (email: string) => {
  const result = await pool.query(
    `
    SELECT id
    FROM teachers
    WHERE LOWER(email) = LOWER($1)
    `,
    [email],
  );

  return result.rows[0]?.id;
};

export const getTeachers = async () => {
  const result = await pool.query(`
    SELECT
      t.id,
      t.name,
      t.email,
      t.contact_number AS "contactNumber",
      s.name AS "subject"
    FROM teachers t
    JOIN subjects s ON t.subject_id = s.id
    ORDER BY t.id ASC
  `);

  return result.rows;
};
