import { useState, type FormEvent } from "react";
import type { Todo } from "../api/todo";
import { useDeleteTodo, useUpdateTodo } from "../hooks/useTodos";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingName, setEditingName] = useState(todo.name);

  const updateMutation = useUpdateTodo();
  const deleteMutation = useDeleteTodo();

  const isBusy = updateMutation.isPending || deleteMutation.isPending;
  const itemError = updateMutation.error ?? deleteMutation.error;

  const startEdit = () => {
    setEditingName(todo.name);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setEditingName(todo.name);
    setIsEditing(false);
  };

  const handleEditSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = editingName.trim();
    if (!trimmed) return;
    updateMutation.mutate(
      { id: todo._id, name: trimmed },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  return (
    <li
      style={{
        padding: "8px 10px",
        border: "1px solid #333",
        borderRadius: 6,
        opacity: deleteMutation.isPending ? 0.5 : 1,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {isEditing ? (
          <form
            onSubmit={handleEditSubmit}
            style={{ display: "flex", flex: 1, gap: 6 }}
          >
            <input
              type="text"
              value={editingName}
              onChange={(e) => setEditingName(e.target.value)}
              disabled={updateMutation.isPending}
              style={{ flex: 1, padding: "4px 8px" }}
              autoFocus
            />
            <button
              type="submit"
              disabled={updateMutation.isPending || !editingName.trim()}
            >
              {updateMutation.isPending ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              disabled={updateMutation.isPending}
            >
              Cancel
            </button>
          </form>
        ) : (
          <>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flex: 1,
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={todo.status}
                disabled={isBusy}
                onChange={() =>
                  updateMutation.mutate({ id: todo._id, status: !todo.status })
                }
              />
              <span
                style={{
                  textDecoration: todo.status ? "line-through" : "none",
                  opacity: todo.status ? 0.6 : 1,
                }}
              >
                {todo.name}
              </span>
            </label>
            <button type="button" onClick={startEdit} disabled={isBusy}>
              Edit
            </button>
            <button
              type="button"
              onClick={() => deleteMutation.mutate(todo._id)}
              disabled={isBusy}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </button>
          </>
        )}
      </div>

      {itemError && (
        <p style={{ color: "#ef4444", marginTop: 6, marginBottom: 0, fontSize: 13 }}>
          Error: {itemError.message}
        </p>
      )}
    </li>
  );
}
