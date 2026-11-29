import "dotenv/config";
import { createClient } from "redis";

const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
  throw new Error("REDIS_URL is not defined");
}

export const client_redis = createClient({
  url:process.env.REDIS_URL!
});

client_redis.on("error", (error: Error) => {
  console.error("Redis Client Error:", error);
});

export const connectionRedis = async (): Promise<void> => {
  try {
    if (client_redis.isOpen) return;

    await client_redis.connect();
    await client_redis.ping();

    console.log("Redis connected successfully 😁");
  } catch (error: unknown) {
    console.error("Redis connection failed 😥", error);
    throw error;
  }
};