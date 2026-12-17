import type { Request, Response } from "express";
import { Todo } from "../../models/todo.js";

export async function createTodo(req: Request, res: Response): Promise<void> {
  try {
    const { name, status } = req.body as { name?: unknown; status?: unknown };

    if (typeof name !== "string" || name.trim().length === 0) {
      res.status(400).json({ message: "Todo name is required" });
      return;
    }

    const todo = await Todo.create({
      name: name.trim(),
      status: typeof status === "boolean" ? status : false,
    });

    res.status(201).json(todo);
  } catch (error) {
    console.error("Error creating todo:", error);
    res.status(500).json({ message: "Failed to create todo" });
  }
}
