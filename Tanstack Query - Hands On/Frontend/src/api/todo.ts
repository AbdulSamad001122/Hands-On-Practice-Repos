import axios from "axios";

export interface Todo {
  _id: string;
  name: string;
  status: boolean;
}

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export async function getTodos(): Promise<Todo[]> {
  const { data } = await api.get<Todo[]>("/todos");
  return data;
}

export async function createTodo(name: string): Promise<Todo> {
  const { data } = await api.post<Todo>("/todos", { name, status: false });
  return data;
}

export async function updateTodo({
  id,
  name,
  status,
}: {
  id: string;
  name?: string;
  status?: boolean;
}): Promise<Todo> {
  const { data } = await api.patch<Todo>(`/todos/${id}`, { name, status });
  return data;
}

export async function deleteTodo(id: string): Promise<void> {
  await api.delete(`/todos/${id}`);
}
