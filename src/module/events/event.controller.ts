import type { Request, Response } from "express";
import { eventServices } from "./event.service";

const createEvent = async (req: Request, res: Response) => {
  try {
    // console.log("from event controller",req.body);
    // console.log("from event controller",req?.user?.rows[0].id);
    const user_id = req?.user?.rows[0].id;
    const result = await eventServices.createEventInDB(req.body, user_id);

    res.status(201).json({
      success: true,
      message: "event created successfully!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getAllEvent = async (req: Request, res: Response) => {
  try {
    console.log(req);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const eventController = {
  createEvent,
  getAllEvent,
};
