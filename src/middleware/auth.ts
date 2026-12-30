import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import type { Role } from "../types";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // first => check if the token exists
      const token = req.headers.authorization;

      if (!token) {
        return res.status(401).json({
          success: false,
          message: "token missing",
        });
      }

      // second => verify the token
      const decode = jwt.verify(token, config.jwt_secret_key) as JwtPayload;
      const user = await pool.query(
        `
        SELECT * FROM users 
        WHERE email= $1
        `,
        [decode.email],
      );

      // console.log("this is user info from auth middleware", user);

      // third => check if the user exists in the database
      if (user.rowCount === 0) {
        return res.status(404).json({
          success: false,
          message: "User Not Found!",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        return res.status(403).json({
          success: false,
          message: "You ain't an organizer!",
        });
      }

      req.user = user;
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
