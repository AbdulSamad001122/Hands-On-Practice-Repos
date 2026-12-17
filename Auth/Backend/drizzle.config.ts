import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not set. Add it to your .env file.');
}

export default defineConfig({
  out: './drizzle',
  schema: ['./src/app/db/schema.ts', './src/app/db/auth-schema.ts'],
  dialect: 'postgresql',
  dbCredentials: {
    url: databaseUrl,
  },
});
