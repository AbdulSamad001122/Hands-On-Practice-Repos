import type { Request, Response } from "express";
import { and, eq } from "drizzle-orm";
import { db } from "@/app/db/index.ts";
import { todosSchema } from "@/app/db/schema.ts";

export async function updateTodo(req: Request, res: Response) {
  const { user } = res.locals.session;
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid todo id" });
    return;
  }

  const { name, description } = req.body ?? {};
  const updates: { name?: string; description?: string | null } = {};

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      res.status(400).json({ error: "Todo name cannot be empty" });
      return;
    }
    updates.name = name.trim();
  }

  if (description !== undefined) {
    if (description !== null && typeof description !== "string") {
      res.status(400).json({ error: "Description must be a string" });
      return;
    }
    updates.description =
      typeof description === "string" && description.trim() !== ""
        ? description.trim()
        : null;
  }

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: "Nothing to update" });
    return;
  }

  try {
    const [todo] = await db
      .update(todosSchema)
      .set(updates)
      .where(and(eq(todosSchema.id, id), eq(todosSchema.userId, user.id)))
      .returning();

    if (!todo) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }

    res.json(todo);
  } catch (error) {
    console.error("updateTodo failed:", error);
    res.status(500).json({ error: "Failed to update todo" });
  }
}
