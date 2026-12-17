import { useState, type FormEvent } from "react";
import { Loader2, Plus } from "lucide-react";
import type { TodoInput } from "@/lib/api";
import { getErrorMessage } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TodoComposerProps = {
  onAdd: (input: TodoInput) => Promise<void>;
};

export function TodoComposer({ onAdd }: TodoComposerProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim() === "") {
      setError("Give your todo a name first.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await onAdd({
        name: name.trim(),
        description: description.trim() === "" ? null : description.trim(),
      });
      setName("");
      setDescription("");
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add a todo</CardTitle>
        <CardDescription>
          Keep it short. You can always edit it later.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="grid gap-2">
              <Label htmlFor="todo-name">Name</Label>
              <Input
                id="todo-name"
                placeholder="e.g. Finish the auth flow"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={200}
                required
              />
            </div>

            <Button type="submit" disabled={saving} className="sm:mb-0">
              {saving ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Plus className="size-4" />
              )}
              {saving ? "Adding..." : "Add todo"}
            </Button>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="todo-description">
              Description{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <Textarea
              id="todo-description"
              placeholder="Any extra details worth remembering..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={1000}
              rows={2}
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
