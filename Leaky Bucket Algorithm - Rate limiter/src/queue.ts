import { Queue } from "bullmq";
import process from "node:process";

export const QUEUE_NAME = "leaky-bucket-queue";

const redisPassword = process.env.REDIS_PASSWORD;

if (!redisPassword) {
  throw new Error("REDIS_PASSWORD must be set in the .env file");
}

export const redisConfig = {
  host: "127.0.0.1",
  port: 6379,
  password: redisPassword,
  maxRetriesPerRequest: null,
};

export const queue = new Queue(QUEUE_NAME, { connection: redisConfig });
