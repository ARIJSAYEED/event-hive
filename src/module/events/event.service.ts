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

const deleteEventFromDB = async (id: string) => {

  // todo = check if the event really belongs to that user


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
  deleteEventFromDB,
  getSingleEventFromDB,
};
