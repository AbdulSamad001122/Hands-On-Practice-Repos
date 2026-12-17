# TanStack Query - Hands On (Todo App)

A full-stack Todo practice project built to learn **TanStack Query (React Query)** with a separate **Express + MongoDB (Mongoose)** backend, covering `useQuery`, `useMutation`, cache invalidation, loading/syncing states, and error handling.

## Tech Stack

### Backend (`Backend/`)
- **Runtime & Language:** Node.js, TypeScript, `tsx`
- **Framework:** Express 5 (`cors`, `dotenv`)
- **Database & ODM:** MongoDB with Mongoose (`mongoose`)

### Frontend (`Frontend/`)
- **Framework & Build Tool:** React 19, TypeScript, Vite
- **Server State Management:** TanStack Query v5 (`@tanstack/react-query`)
- **HTTP Client:** Axios (`axios`)

## Project Structure

```text
Tanstack Query - Hands On/
├── Backend/
│   ├── db/connect.ts            # MongoDB connection helper
│   ├── models/todo.ts           # Mongoose Todo schema (name, status)
│   ├── routes/todos/            # Separate route handlers (get, create, update, delete)
│   ├── index.ts                 # Express app entry (port 3000)
│   └── .env                     # MONGO_URI & PORT (ignored by Git)
└── Frontend/
    └── src/
        ├── api/todo.ts          # Axios CRUD functions
        ├── hooks/useTodos.ts    # Custom TanStack Query hooks + cache invalidation
        ├── provider/query.ts    # Shared QueryClient instance
        └── components/          # AddTodoForm, TodoItem, TodoList
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/todos` | Fetch all todos |
| `POST` | `/todos` | Create a new todo (`name`, `status`) |
| `PATCH` | `/todos/:id` | Update `name` and/or toggle `status` |
| `DELETE` | `/todos/:id` | Delete a todo |

## Getting Started

### 1. Backend
```bash
cd Backend
npm install
# Add your MongoDB connection string to Backend/.env (MONGO_URI=...)
npm run dev
```

### 2. Frontend
```bash
cd Frontend
npm install
npm run dev
```
