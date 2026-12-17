import { Router } from "express";
import { getTodos } from "./getTodos.js";
import { createTodo } from "./createTodo.js";
import { updateTodo } from "./updateTodo.js";
import { deleteTodo } from "./deleteTodo.js";

const todosRouter = Router();

todosRouter.get("/", getTodos);
todosRouter.post("/", createTodo);
todosRouter.patch("/:id", updateTodo);
todosRouter.delete("/:id", deleteTodo);

export default todosRouter;
