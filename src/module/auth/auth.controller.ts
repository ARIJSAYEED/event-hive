import type { Request, Response } from "express";

const loginUser = (req: Request, res: Response) => {
  console.log(req);
  res.status(201).json({
    success: true,
    message: "User LoggedIn successfully!",
    data: req.body,
  });
};

export const authController = {
  loginUser,
};
