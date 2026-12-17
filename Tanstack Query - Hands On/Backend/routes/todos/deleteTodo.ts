import type { Request, Response } from "express";
import mongoose from "mongoose";
import { Todo } from "../../models/todo.js";

export async function deleteTodo(req: Request, res: Response): Promise<void> {
  try {
    const id = typeof req.params.id === "string" ? req.params.id : "";
    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid todo ID" });
      return;
    }

    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.json({ message: "Todo deleted", id: deleted._id });
  } catch (error) {
    console.error("Error deleting todo:", error);
    res.status(500).json({ message: "Failed to delete todo" });
  }
}
