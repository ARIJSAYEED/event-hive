import { pool } from "../../db/index";
import type { IUser } from "./user.interface";
import bcrypt from "bcryptjs";

// const createUserIntoDB = async (payload: IUser) => {
//   const { name, email, password, role } = payload;
//   const hashPassword = await bcrypt.hash(password, 10);

//   const result = await pool.query(
//     `
//         INSERT INTO users(name, email, password, role) 
//         VALUES ($1, $2, $3, COALESCE($4, 'attendee')) 
//         RETURNING *
//         `,
//     [name, email, hashPassword, role],
//   );
//   delete result.rows[0].password;
//   return result;
// };

const getAllUserFromDB = async () => {
  const result = pool.query(
    `
      SELECT * FROM users;
      `,
  );
  return result;
};

const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM users WHERE id=$1
    `,
    [id],
  );
  delete result.rows[0].password;
  return result;
};

const updateUserInDB = async (payload: any, id: string) => {
  const { name, password, role } = payload;

  const result = await pool.query(
    `
    UPDATE users
    SET
    name = COALESCE($1, name),
    password = COALESCE($2, password),
    role = COALESCE($3, role),
    updated_at = NOW()

    WHERE id = $4 RETURNING *
    `,
    [name ?? null, password ?? null, role ?? null, id],
  );

  return result;
};

const deleteUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
    DELETE FROM users WHERE id=$1
    `,
    [id],
  );
  return result;
};

export const userService = {
  // createUserIntoDB,
  getAllUserFromDB,
  getSingleUserFromDB,
  deleteUserFromDB,
  updateUserInDB,
};
