import { pgTable, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { user } from "./auth-schema.ts";

export const todosSchema = pgTable(
  "todos",
  (t) => ({
    id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
    name: t.varchar().notNull(),
    description: t.varchar(),

    userId: t
      .text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  }),

  (table) => [index("todos_user_id_idx").on(table.userId)],
);

export const todosRelations = relations(todosSchema, ({ one }) => ({
  user: one(user, {
    fields: [todosSchema.userId],
    references: [user.id],
  }),
}));

export const userTodosRelations = relations(user, ({ many }) => ({
  todos: many(todosSchema),
}));

export type Todo = typeof todosSchema.$inferSelect;
export type NewTodo = typeof todosSchema.$inferInsert;
