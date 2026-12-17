import { useState } from "react";
import { Circle, Pencil, Trash2 } from "lucide-react";
import type { Todo, TodoInput } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { DeleteTodoDialog } from "./DeleteTodoDialog";
import { EditTodoDialog } from "./EditTodoDialog";

type TodoItemProps = {
  todo: Todo;
  onUpdate: (id: number, input: TodoInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export function TodoItem({ todo, onUpdate, onDelete }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  return (
    <div className="group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-muted/40">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Circle className="size-3.5" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {todo.name}
        </p>
        <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
          {todo.description?.trim() ? todo.description : "No description"}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-0.5 opacity-70 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Edit ${todo.name}`}
          onClick={() => setEditing(true)}
        >
          <Pencil className="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Delete ${todo.name}`}
          className="text-muted-foreground hover:text-destructive"
          onClick={() => setDeleting(true)}
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>

      <EditTodoDialog
        todo={editing ? todo : null}
        onClose={() => setEditing(false)}
        onSave={onUpdate}
      />

      <DeleteTodoDialog
        todo={deleting ? todo : null}
        onClose={() => setDeleting(false)}
        onConfirm={onDelete}
      />
    </div>
  );
}
