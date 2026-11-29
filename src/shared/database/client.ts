import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";


export const pool = new Pool({
  connectionString:process.env.DATABASE_URL,
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

export const db = drizzle({
  client: pool,
});

export const connectDatabase = async (): Promise<void> => {
  const client = await pool.connect();

  try {
    await client.query("SELECT 1");
    console.log("PostgreSQL connected successfully😍");
  } catch (error) {
    console.error("PostgreSQL connection failed:", error);
    throw error;
  } finally {
    client.release();
  }
};