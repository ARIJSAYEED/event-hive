import { type Request, type Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    const result = await userService.createUserIntoDB(body);

    res.status(201).json({
      success: true,
      message: "User created successfully!",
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

const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUserFromDB();

    console.log("this is req.user from get all user route",req.user);

    res.status(201).json({
      success: true,
      message: `${result.rowCount} User found`,
      data: result?.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.getSingleUserFromDB(
      req.params.id as string,
    );
    res.status(201).json({
      success: true,
      message: `User found successfully!`,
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

const updateUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.updateUserInDB(
      req.body,
      req.params.id as string,
    );
    // console.log(result);

    if (result.rowCount === 0) {
      res.status(404).json({
        sucess: false,
        message: "User not found!",
      });
    }

    res.status(201).json({
      success: true,
      message: "User Updated successfully!",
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

const deleteUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.deleteUserFromDB(req.params.id as string);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found!!",
      });
    }
    res.status(201).json({
      success: true,
      message: "User Deleted successfully!",
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const userController = {
  createUser,
  getAllUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
