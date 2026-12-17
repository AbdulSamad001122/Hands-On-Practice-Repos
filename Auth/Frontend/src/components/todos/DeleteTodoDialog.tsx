import { useEffect, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import type { Todo } from "@/lib/api";
import { getErrorMessage } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type DeleteTodoDialogProps = {
  todo: Todo | null;
  onClose: () => void;
  onConfirm: (id: number) => Promise<void>;
};

export function DeleteTodoDialog({
  todo,
  onClose,
  onConfirm,
}: DeleteTodoDialogProps) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (todo) setError(null);
  }, [todo]);

  async function handleDelete() {
    if (!todo) return;

    setDeleting(true);
    setError(null);

    try {
      await onConfirm(todo.id);
      onClose();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AlertDialog
      open={Boolean(todo)}
      onOpenChange={(open) => {
        if (!open && !deleting) onClose();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className="text-destructive">
            <Trash2 />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete this todo?</AlertDialogTitle>
          <AlertDialogDescription>
            &ldquo;{todo?.name}&rdquo; will be permanently removed. This cannot
            be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting && <Loader2 className="size-4 animate-spin" />}
            {deleting ? "Deleting..." : "Delete todo"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
