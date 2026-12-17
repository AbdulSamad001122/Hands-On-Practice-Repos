import express, { type Express, type Request, type Response } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "@/app/lib/auth.ts";
import { requireAuth } from "@/app/middleware/require-auth.ts";
import { todosRouter } from "@/app/api/Todos/index.ts";

const app: Express = express();

const PORT = 3000;

app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use(express.json());

app.use("/api/todos", todosRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.get("/api/profile", requireAuth, (req, res) => {
  const { user } = res.locals.session; // ← read it here
  res.json({ id: user.id, email: user.email });
});

app.listen(PORT, () => {
  console.log(`Server is listening on ${PORT}`);
});
