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
    console.log("Database connected!!");
  } catch (error) {
    console.log(error);
  }
};
