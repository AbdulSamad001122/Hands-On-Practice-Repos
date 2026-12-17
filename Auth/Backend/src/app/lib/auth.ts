import "dotenv/config";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/app/db/index.ts";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  trustedOrigins: ["http://localhost:5173"],

  emailAndPassword: {
    enabled: true,
  },

  // Session lives for 7 days of INACTIVITY.
  // While the user keeps using the app it is refreshed, so nobody is logged
  // out in the middle of using it. After 7 days away, the next visit asks
  // them to sign in again.
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60, // refresh at most once per hour of activity
  },
});
