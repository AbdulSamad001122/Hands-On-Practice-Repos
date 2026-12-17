import { ClipboardList, Plus, RefreshCw } from "lucide-react";
import type { Todo, TodoInput } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onUpdate: (id: number, input: TodoInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export function TodoList({
  todos,
  loading,
  error,
  onRetry,
  onUpdate,
  onDelete,
}: TodoListProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b">
        <div className="flex items-start justify-between gap-3">
          <div className="grid gap-1">
            <CardTitle>Your todos</CardTitle>
            <CardDescription>
              Everything you need to get done, newest first.
            </CardDescription>
          </div>
          <Badge variant="secondary">{todos.length}</Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {loading ? (
          <div className="divide-y">
            {[0, 1, 2].map((key) => (
              <div key={key} className="flex items-start gap-3 px-4 py-3.5">
                <Skeleton className="size-8 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/5" />
                  <Skeleton className="h-3 w-3/5" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button variant="outline" size="sm" onClick={onRetry}>
              <RefreshCw className="size-3.5" />
              Try again
            </Button>
          </div>
        ) : todos.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-muted">
              <ClipboardList className="size-5 text-muted-foreground" />
            </span>
            <div className="grid gap-1">
              <p className="font-medium">No todos yet</p>
              <p className="text-sm text-muted-foreground">
                Add your first one above and it will show up here.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Plus className="size-3" /> Add a todo
            </span>
          </div>
        ) : (
          <div className="divide-y">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdate}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
