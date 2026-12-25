import type { Request, Response } from "express";
import { authService } from "./auth.service";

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
};
