import type { Request, Response } from "express";
import { eq } from "drizzle-orm";
import { db } from "@/app/db/index.ts";
import { todosSchema } from "@/app/db/schema.ts";


export async function getTodos(_req: Request, res: Response) {
  const { user } = res.locals.session;

  try {
    const todos = await db.query.todosSchema.findMany({
      where: eq(todosSchema.userId, user.id),
      columns: {
        id: true,
        name: true,
        description: true,
      },
      orderBy: (todos, { desc }) => [desc(todos.id)],
    });

    res.json(todos);
  } catch (error) {
    console.error("getTodos failed:", error);
    res.status(500).json({ error: "Failed to load todos" });
  }
}
