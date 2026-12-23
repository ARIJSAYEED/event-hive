import { pool } from "../../db";

const createEventInDB = async (payload: any, user_id: number) => {
  // console.log("this is from createeventintodb payload", payload, user_id);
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

export const eventServices = { createEventInDB };
