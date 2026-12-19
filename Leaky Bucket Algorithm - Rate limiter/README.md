# Leaky Bucket Rate Limiter

## Local setup

1. Copy `.env.example` to `.env` and set a strong local `REDIS_PASSWORD`.
2. Start Redis with `docker compose up -d`.
3. Install dependencies with `npm install`, then build with `npm run build`.
4. Run the API and worker in separate terminals with `npm run start:api` and
   `npm run start:worker`.

The `.env` file is ignored by Git and is used by both Docker Compose and the
Node.js start scripts.
