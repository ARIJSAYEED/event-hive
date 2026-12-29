import { pool } from "../../db";
import type { IEvent } from "./event.interface";

const createEventInDB = async (payload: IEvent, user_id: number) => {
  // console.log("this is from createEventIntoDB payload", payload, user_id);

  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
  } = payload;

  const result = await pool.query(
    `
    INSERT INTO events(title, description, category, date, location, total_seats,available_seats, price, organizer_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      user_id,
    ],
  );

  return result;
};

// todo - need to add search query
const getAllEventFromDB = async () => {
  const result = await pool.query(
    `
    SELECT * FROM events;
    `,
  );
  return result;
};

const getSingleEventFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM events
    WHERE id= $1;
    `,
    [id],
  );
  return result;
};

const deleteEventFromDB = async (id: string,user_id:string) => {
  // 1. check if the user is really the owner of this event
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

  // 2. check if the event have any successfull bookings

  const result = await pool.query(
    `
    DELETE FROM events
    WHERE id= $1
    `,
    [id],
  );
  return result;
};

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

export const eventServices = {
  createEventInDB,
  getAllEventFromDB,
  getSingleEventFromDB,
  updateEventIntoDB,
  deleteEventFromDB,
};
