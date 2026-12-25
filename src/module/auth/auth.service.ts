import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { loginUser } from "./auth.interface";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: loginUser) => {
  const { email, password } = payload;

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

  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };

  const accesstoken = jwt.sign(jwtPayload, config.jwt_secret_key, {
    expiresIn: "1d",
  }); //

  const refreshtoken = jwt.sign(jwtPayload, config.jwt_refresh_key, {
    expiresIn: "10d",
  });

  delete user.rows[0].password;
  return { accesstoken, refreshtoken, user: user.rows[0] };
};

export const authService = {
  loginUserIntoDB,
};
