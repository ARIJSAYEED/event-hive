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
    const result = await eventServices.getAllEventFromDB();
    res.status(201).json({
      success: true,
      message: `Events retrieved successfully`,
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getSingleEvent = async (req: Request, res: Response) => {
  try {
    const result = await eventServices.getSingleEventFromDB(
      req.params.id as string,
    );
    res.status(201).json({
      success: true,
      message: `${result.rowCount} event found`,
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

const updateEvent = async (req: Request, res: Response) => {
  try {
    const user_id = req.user?.rows[0].id;
    const result = await eventServices.updateEventIntoDB(
      req.body,
      req.params.id as string,
      user_id,
    );

    res.status(201).json({
      success: true,
      message: `Event updated successfully`,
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

const deleteEvent = async (req: Request, res: Response) => {
  try {
    const user_id = req.user?.rows[0].id;

    const result = await eventServices.deleteEventFromDB(
      req.params.id as string,
      user_id,
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "Event not found!!",
      });
    }

    res.status(201).json({
      success: true,
      message: `event deleted successfully`,
    });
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
  getSingleEvent,
  deleteEvent,
  updateEvent,
};
