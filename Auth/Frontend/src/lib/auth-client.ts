import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: "http://localhost:5173", // your frontend URL (Vite default)
});

export const { signIn, signUp, useSession } = authClient;