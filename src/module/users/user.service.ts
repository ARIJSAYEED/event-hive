import { pool } from "../../db/index";
import type { IUser } from "./user.interface";

const createUserIntoDB = async (payload: IUser) => {
  const { name, email, password } = payload;

  const result = await pool.query(
    `
        INSERT INTO users(name, email, password) 
        VALUES ($1, $2, $3) 
        RETURNING *
        `,
    [name, email, password],
  );
  return result;
};

const getAllUserFromDB = async () => {
  const result = pool.query(
    `
      SELECT * FROM users;
      `,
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
  createUserIntoDB,
  getAllUserFromDB,
  deleteUserFromDB,
};
