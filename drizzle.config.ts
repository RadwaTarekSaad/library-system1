import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/infrastructure/database/schema/*.schema.ts",
  out: "./drizzle",
  schemaFilter: ["users", "authors", "books", "borrowing"],
  dbCredentials: { url: process.env.DATABASE_URL! },
});