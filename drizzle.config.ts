/// <reference types="node" />
import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/modules/*/infrastructure/persistence/schemas/*.schema.ts",
  out: "./drizzle",
  schemaFilter: ["public"],
  dbCredentials: { url:process.env.DATABASE_URL! },
});
