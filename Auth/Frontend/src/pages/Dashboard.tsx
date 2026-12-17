import { useCallback, useEffect, useState } from "react";
import { CalendarDays, FileText, ListTodo } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
  getErrorMessage,
  todosApi,
  type Todo,
  type TodoInput,
} from "@/lib/api";
import { TodoComposer } from "@/components/todos/TodoComposer";
import { TodoList } from "@/components/todos/TodoList";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type StatCardProps = {
  icon: typeof ListTodo;
  label: string;
  value: string | number;
};

function StatCard({ icon: Icon, label, value }: StatCardProps) {
  return (
    <Card size="sm">
      <CardHeader className="flex-row items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-4" />
        </span>
        <div className="grid gap-0.5">
          <CardDescription>{label}</CardDescription>
          <CardTitle className="text-lg">{value}</CardTitle>
        </div>
      </CardHeader>
    </Card>
  );
}

function Dashboard() {
  const { data: session } = authClient.useSession();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      setTodos(await todosApi.list());
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTodos();
  }, [loadTodos]);

  async function handleCreate(input: TodoInput) {
    const todo = await todosApi.create(input);
    setTodos((current) => [todo, ...current]);
    toast.success("Todo added");
  }

  async function handleUpdate(id: number, input: TodoInput) {
    const updated = await todosApi.update(id, input);
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? updated : todo))
    );
    toast.success("Todo updated");
  }

  async function handleDelete(id: number) {
    await todosApi.remove(id);
    setTodos((current) => current.filter((todo) => todo.id !== id));
    toast.success("Todo deleted");
  }

  const user = session?.user;
  const notesCount = todos.filter((todo) => Boolean(todo.description?.trim()))
    .length;
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        month: "short",
        year: "numeric",
      })
    : "—";

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Your todos
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A simple place to track everything you need to get done.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={ListTodo} label="Total todos" value={todos.length} />
        <StatCard icon={FileText} label="With notes" value={notesCount} />
        <StatCard icon={CalendarDays} label="Member since" value={memberSince} />
      </div>

      <TodoComposer onAdd={handleCreate} />

      <TodoList
        todos={todos}
        loading={loading}
        error={error}
        onRetry={loadTodos}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Dashboard;
