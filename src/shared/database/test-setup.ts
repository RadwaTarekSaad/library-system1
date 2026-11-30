
import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing from .env");
}

const parsedUrl = new URL(databaseUrl);

if (!parsedUrl.password) {
  throw new Error("DATABASE_URL does not contain a password");
}

console.log("Test database environment loaded successfully");
