export type Todo = {
  id: number;
  name: string;
  description: string | null;
};

export type TodoInput = {
  name: string;
  description?: string | null;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string> | undefined),
    },
  });

  if (response.status === 401) {
    window.location.assign("/signin");
    throw new ApiError("Your session expired. Please sign in again.", 401);
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;

    throw new ApiError(body?.error ?? "Something went wrong", response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const todosApi = {
  list: () => request<Todo[]>("/api/todos"),

  create: (input: TodoInput) =>
    request<Todo>("/api/todos", {
      method: "POST",
      body: JSON.stringify(input),
    }),

  update: (id: number, input: Partial<TodoInput>) =>
    request<Todo>(`/api/todos/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    }),

  remove: (id: number) =>
    request<void>(`/api/todos/${id}`, {
      method: "DELETE",
    }),
};

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return "Something went wrong";
}
