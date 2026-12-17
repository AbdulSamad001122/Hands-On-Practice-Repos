import { useTodos } from "../hooks/useTodos";
import { AddTodoForm } from "./AddTodoForm";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const {
    data: todos,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useTodos();

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", padding: "0 16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h1 style={{ margin: 0 }}>Todos</h1>
        {isFetching && !isPending && (
          <span style={{ fontSize: 13, opacity: 0.7 }}>Syncing...</span>
        )}
      </div>

      <AddTodoForm />

      {isPending && <p>Loading todos...</p>}

      {isError && (
        <div>
          <p style={{ color: "#ef4444" }}>
            Failed to load todos: {error.message}
          </p>
          <button type="button" onClick={() => void refetch()}>
            Retry
          </button>
        </div>
      )}

      {todos && todos.length === 0 && <p>No todos yet. Add one above!</p>}

      {todos && todos.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
          {todos.map((todo) => (
            <TodoItem key={todo._id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  );
}
