import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { loginUser } from "./auth.interface";

const loginUserIntoDB = async (payload: loginUser) => {
  const { email, password } = payload;
  console.log(email, password);

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );
  if (user.rowCount === 0) {
    throw new Error("Invalid Credentials!");
  }

  const matchPasssword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPasssword) {
    throw new Error("Incorrect Password!");
  }
  delete user.rows[0].password;
  return user.rows[0];
};

export const authService = {
  loginUserIntoDB,
};
