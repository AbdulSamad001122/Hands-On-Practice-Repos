import type { Request, Response } from "express";
import { and, eq } from "drizzle-orm";
import { db } from "@/app/db/index.ts";
import { todosSchema } from "@/app/db/schema.ts";


export async function deleteTodo(req: Request, res: Response) {
  const { user } = res.locals.session;
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid todo id" });
    return;
  }

  try {
    const [deleted] = await db
      .delete(todosSchema)
      .where(and(eq(todosSchema.id, id), eq(todosSchema.userId, user.id)))
      .returning({ id: todosSchema.id });

    if (!deleted) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }

    res.status(204).end();
  } catch (error) {
    console.error("deleteTodo failed:", error);
    res.status(500).json({ error: "Failed to delete todo" });
  }
}
