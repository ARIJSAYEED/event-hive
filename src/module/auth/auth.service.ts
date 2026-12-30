import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { loginUser } from "./auth.interface";
import jwt from "jsonwebtoken";
import config from "../../config";

const signupUserIntoDB = async (payload: any) => {
  const { name, email, password, role } = payload;

  const userExist = await pool.query(
    `
    SELECT * FROM users
    WHERE email = $1
    `,
    [email],
  );

  // console.log(userExist);

  if (userExist.rowCount) {
    const error: any = new Error("email already registered");
    error.statusCode = 409;
    throw error;
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
        INSERT INTO users(name, email, password, role) 
        VALUES ($1, $2, $3, COALESCE($4, 'attendee')) 
        RETURNING *
        `,
    [name, email, hashPassword, role],
  );
  delete result.rows[0].password;
  return result;
};

const loginUserIntoDB = async (payload: loginUser) => {
  const { email, password } = payload;

  const user = await pool.query(
    `
    SELECT * FROM users 
    WHERE email = $1
    `,
    [email],
  );

  const isPasswordMatched = await bcrypt.compare(
    password,
    user.rows[0].password,
  );

  if (!isPasswordMatched || !user.rowCount) {
    const error: any = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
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
  signupUserIntoDB,
};
