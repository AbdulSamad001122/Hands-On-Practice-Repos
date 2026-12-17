import type { Request, Response } from "express";
import mongoose from "mongoose";
import { Todo } from "../../models/todo.js";

export async function updateTodo(req: Request, res: Response): Promise<void> {
  try {
    const id = typeof req.params.id === "string" ? req.params.id : "";
    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid todo ID" });
      return;
    }

    const { name, status } = req.body as { name?: unknown; status?: unknown };
    const updates: { name?: string; status?: boolean } = {};

    if (name !== undefined) {
      if (typeof name !== "string" || name.trim().length === 0) {
        res.status(400).json({ message: "Todo name cannot be empty" });
        return;
      }
      updates.name = name.trim();
    }

    if (status !== undefined) {
      if (typeof status !== "boolean") {
        res.status(400).json({ message: "Todo status must be a boolean" });
        return;
      }
      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      res.status(400).json({ message: "Provide name or status to update" });
      return;
    }

    const updated = await Todo.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.json(updated);
  } catch (error) {
    console.error("Error updating todo:", error);
    res.status(500).json({ message: "Failed to update todo" });
  }
}
