import type { Request, Response } from "express";
import { authService } from "./auth.service";

const signupUser = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    const result = await authService.signupUserIntoDB(body);

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: result?.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoDB(req.body);
    const { refreshtoken } = result;

    // set refresh-token to browser cookie
    res.cookie("refreshtoken", refreshtoken, {
      secure: false,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      domain: "localhost",
    });

    res.status(200).json({
      success: true,
      message: "User Logged in successfully!",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

// const generatetoken = async (req: Request, res: Response) => {};

export const authController = {
  loginUser,
  signupUser,
};
