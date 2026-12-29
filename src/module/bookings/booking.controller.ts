import type { Request, Response } from "express";
import { bookingService } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const user_id = req.user?.rows[0].id;
    const result = await bookingService.createBookingIntoDB(req.body, user_id);
    res.status(201).json({
      success: true,
      message: "ticket booked successfully!",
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

const getUsersBooking = async (req: Request, res: Response) => {
  try {
    const user_id=req.user?.rows[0].id

    // console.log("from getUsersBookin",user_id);

    const result = await bookingService.getUsersBookingFromDB(user_id);

    // console.log(result);

    res.status(201).json({
      success: true,
      message: `${result.rowCount} booking found`,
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

const cancelBooking = async (req: Request, res: Response) => {
  try {
    const event_id = req.body.event_id;
    const booking_id = req.params.id;
    const user_id = req.user?.rows[0].id;
    // console.log(event_id, booking_id, user_id);
    const result = await bookingService.cancelBookingIntoDB(
      event_id,
      booking_id as string,
      user_id,
    );
    console.log(result);
    res.status(201).json({
      success: true,
      message: `Booking cancelled successfully`,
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

export const bookingController = {
  createBooking,
  getUsersBooking,
  cancelBooking,
};
