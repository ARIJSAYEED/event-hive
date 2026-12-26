import { pool } from "../../db";

const createBookingIntoDB = async (payload: any, user_id: string) => {
  const { event_id, tickets_booked, status } = payload;

  const event = await pool.query(
    `
    SELECT * FROM events
    WHERE id= $1
    `,
    [event_id],
  );

  console.log("from booking service", event.rows[0]);

  // check if the event actually exist
  if (!event.rowCount) {
    throw new Error("Event was not found!");
  }

  // check if the user is organizer of this event or not
  if (event.rows[0].organizer_id === user_id) {
    throw new Error("you can't book tickets, You are the organizer!");
  }

  // check if the tickets_booked is positive or not
  if (tickets_booked <= 0) {
    throw new Error("tickets_booked must be a positive number");
  }

  // calculate total price
  const total_price = event.rows[0].price * tickets_booked;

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
