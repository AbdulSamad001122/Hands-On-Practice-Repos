import type { Request, Response } from "express";
import { db } from "@/app/db/index.ts";
import { todosSchema } from "@/app/db/schema.ts";


export async function createTodo(req: Request, res: Response) {
  const { user } = res.locals.session;
  const { name, description } = req.body ?? {};

  if (typeof name !== "string" || name.trim() === "") {
    res.status(400).json({ error: "Todo name is required" });
    return;
  }

  if (
    description !== undefined &&
    description !== null &&
    typeof description !== "string"
  ) {
    res.status(400).json({ error: "Description must be a string" });
    return;
  }

  try {
    const [todo] = await db
      .insert(todosSchema)
      .values({
        name: name.trim(),
        description:
          typeof description === "string" && description.trim() !== ""
            ? description.trim()
            : null,
        userId: user.id,
      })
      .returning();

    res.status(201).json(todo);
  } catch (error) {
    console.error("createTodo failed:", error);
    res.status(500).json({ error: "Failed to create todo" });
  }
}
