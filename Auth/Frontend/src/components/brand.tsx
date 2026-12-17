import { Link } from "react-router";
import { ListTodo } from "lucide-react";
import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <Link
      to="/dashboard"
      className={cn(
        "flex items-center gap-2 font-heading text-sm font-semibold tracking-tight",
        className
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <ListTodo className="size-4" />
      </span>
      <span>Auth Todos</span>
    </Link>
  );
}
