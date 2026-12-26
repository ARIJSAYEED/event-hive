import { pool } from "../../db";

const createBookingIntoDB = async (payload: any, user_id: string) => {
  // check if the event actually exist
  // check if the user is organizer of this event or not
  const { event_id, tickets_booked, total_price, status } = payload;
  const result = await pool.query(
    `
    INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price, status)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
    `,
    [event_id, user_id, tickets_booked, total_price, status],
  );
  return result;
};

const getAllBookingFromDB = async () => {
  const result = await pool.query(
    `
  SELECT * FROM bookings
  `,
  );
  return result;
};

export const bookingService = { createBookingIntoDB, getAllBookingFromDB };
