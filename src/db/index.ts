import { Pool } from "pg";
import config from "../config";

const url = config.connection_string;

if (!url) {
  throw new Error("URL is not provided!");
}

export const pool = new Pool({
  connectionString: url,
});

export const initDB = async () => {
  try {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'attendee',
          
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
        );
        `);
    await pool.query(`
        CREATE TABLE IF NOT EXISTS events(
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        category VARCHAR(100) NOT NULL,
        date TIMESTAMPTZ NOT NULL,
        location VARCHAR(255) NOT NULL,
        total_seats INTEGER NOT NULL,
        available_seats INTEGER NOT NULL,
        price NUMERIC(10, 2) DEFAULT 0.00,

        organizer_id INTEGER NOT NULL REFERENCES users(id) 
        ON DELETE CASCADE,

        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),

        CONSTRAINT valid_total_seats CHECK (total_seats > 0),
        CONSTRAINT valid_available_seats CHECK (
        available_seats >= 0 AND available_seats <= total_seats
        ),
        CONSTRAINT valid_price CHECK (price >= 0)
        
        );
        `);
    await pool.query(
      `
      CREATE TABLE IF NOT EXISTS bookings(
      id SERIAL PRIMARY KEY,

      event_id INTEGER NOT NULL REFERENCES events(id)     
      ON DELETE CASCADE,
      attendee_id INTEGER NOT NULL REFERENCES users(id), 

      tickets_booked INTEGER NOT NULL,
      total_price NUMERIC(10, 2) NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'confirmed',

      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
      )
      `,
    );
    console.log("Database connected!!");
  } catch (error) {
    console.log(error);
  }
};
