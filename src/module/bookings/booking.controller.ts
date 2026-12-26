import type { Request, Response } from "express";

const getAllBooking = (req: Request, res: Response) => {
  try {
    res.status(201).json({
    success: true,
    message: "here are all evevnts",
  });
  } catch (error) {
    
  }
};

export const bookingController = { getAllBooking };
