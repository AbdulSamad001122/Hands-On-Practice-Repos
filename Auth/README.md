# Auth + Todos (Better Auth + Drizzle + React)

A full-stack authentication and Todo practice project featuring sign-up/sign-in, protected routes, and authenticated Todo CRUD operations.

## Tech Stack

### Backend (`Backend/`)
- **Runtime & Language:** Node.js, TypeScript, `tsx`
- **Framework:** Express 5
- **Authentication:** Better Auth (`better-auth`)
- **Database & ORM:** PostgreSQL (Neon Serverless `@neondatabase/serverless`) with Drizzle ORM (`drizzle-orm`, `drizzle-kit`)
- **Env Config:** `dotenv`

### Frontend (`Frontend/`)
- **Framework & Build Tool:** React 19, TypeScript, Vite
- **Routing:** React Router (`react-router`)
- **Auth Client:** Better Auth React client (`better-auth`)
- **UI & Styling:** Tailwind CSS v4, shadcn/ui, Base UI (`@base-ui/react`), Lucide icons, Sonner toasts, `next-themes` (dark/light mode)

## Project Structure

```text
Auth/
├── Backend/
│   ├── drizzle/                 # Generated SQL migrations
│   └── src/
│       ├── index.ts             # Express server entry
│       └── app/
│           ├── api/Todos/       # Todo CRUD route handlers
│           ├── db/              # Drizzle DB connection & schemas (auth + todos)
│           ├── lib/             # Better Auth configuration
│           └── middleware/      # Auth guard middleware
└── Frontend/
    └── src/
        ├── components/          # Auth forms, layout, shadcn UI, Todo components
        ├── lib/                 # API & Better Auth client helpers
        └── pages/               # Dashboard page
```

## Getting Started

### 1. Backend
```bash
cd Backend
npm install
# Add your Neon/PostgreSQL connection string & auth secrets to Backend/.env
npm run db:push
npm run dev
```

### 2. Frontend
```bash
cd Frontend
npm install
npm run dev
```
