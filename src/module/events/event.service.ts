import { pool } from "../../db";
import type { IEvent } from "./event.interface";

// create event
const createEventInDB = async (payload: IEvent, organizer_id: string) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const result = await pool.query(
    `
    INSERT INTO events(title, description, category, date, location, total_seats,available_seats, price, organizer_id)
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizer_id,
    ],
  );

  return result;
};

// todo - need to add search query
// get all events
const getAllEventFromDB = async () => {
  const result = await pool.query(
    `
    SELECT * FROM events;
    `,
  );
  return result;
};

// get single event
const getSingleEventFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT events.*, 
    json_build_object(
    'id',users.id,
    'name',users.name,
    'email',users.email
    ) AS organizer

    FROM events
    INNER JOIN users
    ON events.organizer_id = users.id
    
    WHERE events.id= $1;
    `,
    [id],
  );

  if (result.rowCount === 0) {
    const error: any = new Error("event not found");
    error.statusCode = 404;
    throw error;
  }

  return result;
};

// update event
const updateEventIntoDB = async (payload: any, id: string, user_id: string) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const event = await pool.query(
    `
    SELECT * FROM events
    WHERE id= $1
    `,
    [id],
  );

  const matchRole = event.rows[0].organizer_id === user_id;

  if (!matchRole) {
    throw new Error("You ain't the organizer of this event!");
  }

  const result = await pool.query(
    `
    UPDATE events
    SET
    title = COALESCE($1, title),
    description = COALESCE($2, description),
    category = COALESCE($3, category),
    date = COALESCE($4, date),
    location = COALESCE($5, location),
    total_seats = COALESCE($6, total_seats),
    price = COALESCE($7, price),
    updated_at = NOW()
    
    WHERE id = $8 RETURNING *
    `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      price ?? null,
      id,
    ],
  );
  return result;
};

// delete event
const deleteEventFromDB = async (id: string, user_id: string) => {
  const event = await pool.query(
    `
      SELECT * FROM events
      WHERE id= $1
      `,
    [id],
  );

  // 1.check if the event exists
  if (event.rowCount === 0) {
    const error: any = new Error("event not found");
    error.statusCode = 404;
    throw error;
  }

  // 2.check if the user is really the owner of this event
  const matchRole = event.rows[0].organizer_id === user_id;

  if (!matchRole) {
    const error: any = new Error("You ain't the organizer of this event");
    error.statusCode = 403;
    throw error;
  }

  // 3.check if the event have any successfull bookings

  const result = await pool.query(
    `
    DELETE FROM events
    WHERE id= $1
    `,
    [id],
  );
  return result;
};

export const eventServices = {
  createEventInDB,
  getAllEventFromDB,
  getSingleEventFromDB,
  updateEventIntoDB,
  deleteEventFromDB,
};
