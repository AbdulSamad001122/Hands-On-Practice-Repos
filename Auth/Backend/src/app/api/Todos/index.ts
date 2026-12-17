import { Router } from "express";
import { requireAuth } from "@/app/middleware/require-auth.ts";
import { createTodo } from "./api.createTodo.ts";
import { deleteTodo } from "./api.deleteTodo.ts";
import { getTodos } from "./api.getTodos.ts";
import { updateTodo } from "./api.updateTodo.ts";


export const todosRouter = Router();

todosRouter.use(requireAuth);

todosRouter.get("/", getTodos);
todosRouter.post("/", createTodo);
todosRouter.patch("/:id", updateTodo);
todosRouter.delete("/:id", deleteTodo);
