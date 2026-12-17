import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../api/todo";

export const TODOS_QUERY_KEY = ["todos"] as const;

export function useTodos() {
  return useQuery({
    queryKey: TODOS_QUERY_KEY,
    queryFn: getTodos,
  });
}

// Marks ["todos"] as stale after a mutation so TanStack Query
// automatically refetches from the backend and keeps the UI in sync.
function useInvalidateTodos() {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
}

export function useCreateTodo() {
  const invalidateTodos = useInvalidateTodos();
  return useMutation({
    mutationFn: createTodo,
    onSuccess: invalidateTodos,
  });
}

export function useUpdateTodo() {
  const invalidateTodos = useInvalidateTodos();
  return useMutation({
    mutationFn: updateTodo,
    onSuccess: invalidateTodos,
  });
}

export function useDeleteTodo() {
  const invalidateTodos = useInvalidateTodos();
  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: invalidateTodos,
  });
}
