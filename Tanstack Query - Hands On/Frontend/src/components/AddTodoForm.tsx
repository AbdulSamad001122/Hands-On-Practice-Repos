import { useState, type FormEvent } from "react";
import { useCreateTodo } from "../hooks/useTodos";

export function AddTodoForm() {
  const [name, setName] = useState("");
  const addMutation = useCreateTodo();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    
    addMutation.mutate(trimmed, {
      onSuccess: () => setName(""),
    });
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a todo..."
          disabled={addMutation.isPending}
          style={{ flex: 1, padding: "8px 10px" }}
        />
        <button
          type="submit"
          disabled={addMutation.isPending || !name.trim()}
        >
          {addMutation.isPending ? "Adding..." : "Add"}
        </button>
      </form>
      {addMutation.isError && (
        <p style={{ color: "#ef4444", marginTop: 6, marginBottom: 0 }}>
          Failed to add: {addMutation.error.message}
        </p>
      )}
    </div>
  );
}
