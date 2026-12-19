import express, { type Express, type Request, type Response } from "express";
import { QUEUE_NAME, queue } from "./queue.ts";

const app: Express = express();
const port = 3000;
const MAX_QUEUE_SIZE = 20;

app.get("/", async (req: Request, res: Response) => {
  const waiting = await queue.getWaitingCount();

  if (waiting >= MAX_QUEUE_SIZE) {
    return res.status(503).json({ message: "Queue is full; try again later." });
  }

  const job = await queue.add(QUEUE_NAME, {
    method: req.method,
    url: req.originalUrl,
  });

  res.status(202).json({ message: "Request queued", jobId: job.id });
});

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});
