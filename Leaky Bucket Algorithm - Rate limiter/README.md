# Leaky Bucket Rate Limiter

A small TypeScript demo of rate-limited request processing. An Express API
accepts requests into a BullMQ queue backed by Redis, and a worker processes
the queued jobs at a controlled rate. The API also limits how many jobs may be
waiting, so the queue cannot grow without bound.

## How it works

1. A client sends `GET /` to the API on port `3000`.
2. The API checks the number of waiting jobs in Redis. If at least 20 jobs are
   waiting, it returns `503 Service Unavailable` with a queue-full message.
3. Otherwise, the API adds a job containing the request method and URL to the
   `leaky-bucket-queue` and returns `202 Accepted` with the job ID.
4. The worker reads jobs from that queue, logs their data, waits for a
   simulated 1.5-second processing delay, and logs when each job completes.

The worker's BullMQ limiter is configured for at most 5 jobs per 1,000 ms.
This is a rate ceiling, not a promise that 5 jobs will complete every second:
the simulated processing delay and worker concurrency also affect throughput.
The API's capacity check counts waiting jobs, not jobs already being processed.

## Project structure

- `src/index.ts` starts the Express API and enqueues incoming requests.
- `src/queue.ts` defines the queue name and shared Redis connection.
- `src/worker.ts` consumes jobs, simulates processing, and sets the worker
  rate limit.
- `docker-compose.yml` runs Redis with persistent data storage.
- `package.json` contains the build and start scripts.

## Requirements

- Node.js 20.6 or newer (the start scripts use Node's `--env-file` option).
- npm.
- Docker with the Docker Compose plugin.

## Run locally

1. Create a local environment file from the example:

   ```powershell
   Copy-Item .env.example .env
   ```

2. Open `.env` and replace the example value with a strong local
   `REDIS_PASSWORD`. Docker Compose uses it to protect Redis, and the Node.js
   start scripts use the same value to connect.
3. Install dependencies and compile the TypeScript:

   ```powershell
   npm install
   npm run build
   ```

4. Start Redis:

   ```powershell
   docker compose up -d
   ```

5. In separate terminals, start the worker and API:

   ```powershell
   npm run start:worker
   ```

   ```powershell
   npm run start:api
   ```

6. Send a request:

   ```text
   http://localhost:3000/
   ```

   For example, with curl:

   ```sh
   curl http://localhost:3000/
   ```

   A successful request returns HTTP `202` and a JSON response with
   `"message": "Request queued"` and the new `jobId`. If 20 jobs are already
   waiting, the API returns HTTP `503`.

## Useful commands

- `npm run build` — compile TypeScript into `dist/`.
- `npm run start:api` — start the API from the compiled output.
- `npm run start:worker` — start the queue worker from the compiled output.
- `docker compose logs -f redis` — view Redis logs.
- `docker compose down` — stop Redis (the named data volume is retained).

The local `.env`, `node_modules/`, and generated `dist/` directory are ignored
by Git. Do not commit the `.env` file or put real credentials in source files.
