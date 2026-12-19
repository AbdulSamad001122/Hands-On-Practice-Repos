import { Worker } from "bullmq";
import { redisConfig, QUEUE_NAME } from "./queue.ts";

const worker = new Worker(
  QUEUE_NAME,
  async (job) => {
    console.log(
      `Processing job ${job.id} with data: ${JSON.stringify(job.data)}`,
    );

    // Mock the delay for processing the job
    await new Promise<void>((resolve) => setTimeout(resolve, 1500));

    return {
      job_id: job.id,
    };
  },
  {
    connection: redisConfig,
    limiter: { max: 5, duration: 1000 },
  },
);

worker.on("completed", (job) => {
  console.log(`Job completed: ${job.id}`);
});

worker.on("error", (error) => {
  console.error("Worker error:", error);
});
