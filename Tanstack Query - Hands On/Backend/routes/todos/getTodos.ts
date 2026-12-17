import type { Request, Response } from "express";
import { Todo } from "../../models/todo.js";

export async function getTodos(_req: Request, res: Response): Promise<void> {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    console.error("Error fetching todos:", error);
    res.status(500).json({ message: "Failed to fetch todos" });
  }
}
