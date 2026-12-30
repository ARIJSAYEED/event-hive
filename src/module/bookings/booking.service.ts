import { pool } from "../../db";
import type { IBooking } from "./booking.interface";

const createBookingIntoDB = async (payload: IBooking, user_id: string) => {
  const { event_id, tickets_booked, status } = payload;

  const event = await pool.query(
    `
    SELECT * FROM events
    WHERE id= $1
    `,
    [event_id],
  );

  // console.log("from booking service", event.rows[0]);

  // 1.check if the event actually exist
  if (!event.rowCount) {
    const error: any = new Error("Event was not found");
    error.statusCode = 404;
    throw error;
  }

  // 2.check if the user is organizer of this event or not
  if (event.rows[0].organizer_id === user_id) {
    const error: any = new Error(
      "you can't book tickets, You are the organizer",
    );
    error.statusCode = 403;
    throw error;
  }

  // 3.check if the tickets_booked is positive or not
  if (tickets_booked <= 0) {
    throw new Error("tickets_booked must be a positive number");
  }

  // 4.decrease available seats
  const seatUpdate = await pool.query(
    `
    UPDATE events
    SET available_seats = available_seats - $1
    WHERE id = $2 AND available_seats >= $1
    `,
    [tickets_booked, event_id],
  );

  // 5.check whether the update succeeded
  if (seatUpdate.rowCount === 0) {
    throw new Error("Not enough tickets available!");
  }

  // 3.calculate total price
  const total_price = event.rows[0].price * tickets_booked;

  const result = await pool.query(
    `
    INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price, status)
    VALUES ($1, $2, $3, $4, COALESCE($5, 'confirmed'))
    RETURNING *
    `,
    [event_id, user_id, tickets_booked, total_price, status],
  );
  return result;
};

const getUsersBookingFromDB = async (user_id: string) => {

  // console.log("from service", user_id);
  
  const result = await pool.query(
    `
    SELECT * FROM bookings
    WHERE attendee_id = $1
    ORDER BY created_at DESC
    `,
    [user_id],
  );

  if (result.rowCount === 0) {
    const error: any = new Error("You haven't booked any tickets");
    error.statusCode = 404;
    throw error;
  }
  return result;
};

const cancelBookingIntoDB = async (
  event_id: string,
  booking_id: string,
  user_id: string,
) => {
  // console.log(event_id, booking_id, user_id);

  // check if the booking exists
  const fetchedBooking = await pool.query(
    `
    SELECT * from bookings
    WHERE id = $1 AND event_id = $2
    `,
    [booking_id, event_id],
  );

  // console.log(fetchedBooking.rows[0]);

  if (fetchedBooking.rowCount === 0) {
    throw new Error("Booking Doesn't exist!");
  }

  // check if the attendee_id = user_id
  const userAuthenticated = fetchedBooking.rows[0].attendee_id === user_id;

  if (!userAuthenticated) {
    throw new Error("Forbidden Access");
  }

  // check booking status
  const bookingStatusAuthenticated =
    fetchedBooking.rows[0].status === "confirmed";

  if (!bookingStatusAuthenticated) {
    throw new Error("Booking is already Cancelled!");
  }

  // console.log(fetchedBooking.rows[0].tickets_booked);

  const bookingStatusUpdate = await pool.query(
    `
    UPDATE bookings
    SET
    status= 'cancelled',
    updated_at = NOW()
    WHERE id = $1
    RETURNING *
    `,
    [booking_id],
  );

  const eventSeatUpdate = await pool.query(
    `
    UPDATE events
    SET 
    available_seats = available_seats + $1,
    updated_at = NOW()
    WHERE id = $2
    `,
    [fetchedBooking.rows[0].tickets_booked, event_id],
  );

  return bookingStatusUpdate;
};

export const bookingService = {
  createBookingIntoDB,
  getUsersBookingFromDB,
  cancelBookingIntoDB,
};
