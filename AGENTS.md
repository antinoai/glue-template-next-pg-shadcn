# Project conventions

Next.js 16 (App Router) + TypeScript (strict) + Tailwind CSS v4 + shadcn/ui + PostgreSQL via Drizzle ORM + Auth.js v5.
Created from the Glue template `next-pg-shadcn`. The approved product plan is in `docs/PLAN.md`: read it before you start a task.

## Commands

| Command                | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `docker compose up -d` | Start Postgres 17 on localhost:5432                       |
| `npm run dev`          | Dev server (Turbopack)                                    |
| `npm run typecheck`    | `next typegen` + `tsc --noEmit`                           |
| `npm run lint`         | ESLint (Next config + Prettier compatibility)             |
| `npm test`             | Vitest unit tests (`src/**/*.test.ts`)                    |
| `npm run test:e2e`     | Playwright tests in `e2e/` (run `npm run build` first)    |
| `npm run format`       | Prettier                                                  |
| `npm run db:generate`  | Write a migration into `drizzle/` from `src/db/schema.ts` |
| `npm run db:migrate`   | Apply pending migrations                                  |
| `npm run db:studio`    | Drizzle Studio                                            |

Before you finish a task, `npm run typecheck`, `npm run lint`, `npm test` and `npm run build` must pass.

## Folder layout

```
src/
  app/
    (app)/            signed-in pages; layout.tsx is the shell (shadcn Sidebar, header, user menu)
      page.tsx        dashboard at /
      <feature>/      page.tsx, actions.ts (Server Actions), components used only here
    (auth)/sign-in/   sign-in page and its actions
    api/              Route Handlers, only for external callers (webhooks, public API, Auth.js)
  components/
    ui/               shadcn/ui components (generated, every component is installed)
    *.tsx             app-level shared components (app-sidebar, nav-user, mode-toggle)
  db/
    schema.ts         the Drizzle schema (re-exports auth-schema.ts first)
    auth-schema.ts    Auth.js tables; do not edit
    index.ts          the `db` client
  lib/
    validation/       zod schemas, one file per area, plus parseFormData
    action-state.ts   ActionState returned by every Server Action
    session.ts        getSession(), requireUser()
  auth.ts             Auth.js config (email magic link via Resend, optional GitHub)
drizzle/              SQL migrations + meta/ (generated; never edit applied migrations)
e2e/                  Playwright tests
docs/PLAN.md          the approved plan (written by Glue)
```

## Rules

**UI**

- Use shadcn components from `@/components/ui`. Do not hand-roll UI primitives (buttons, inputs, dialogs, menus, tables, tooltips, toasts). Every shadcn component is already installed; if you think one is missing, check `src/components/ui` first.
- Forms use `Field`, `FieldLabel`, `FieldError`, `FieldGroup` from `@/components/ui/field`. Toasts use `sonner` (`toast` from "sonner").
- Icons come from `lucide-react`. Style with Tailwind classes and the theme tokens in `src/app/globals.css` (`bg-background`, `text-muted-foreground`, ...); no hard-coded colours. Dark mode works through `next-themes`; check both themes.
- Add top-level pages to the `navItems` list in `src/components/app-sidebar.tsx`.

**Data and mutations**

- Every mutation is a Server Action in an `actions.ts` file next to the page that uses it (`"use server"` at the top). Each action: checks the user (`requireUser()`), validates its input with a zod schema from `src/lib/validation` (`parseFormData`), writes through Drizzle, calls `revalidatePath`/`revalidateTag`, and returns an `ActionState`. Expected failures are returned, not thrown. See `src/app/(app)/settings/actions.ts`.
- Reads happen in Server Components through `db` from `@/db`. Never query the database from Client Components.
- Route Handlers (`src/app/api/**/route.ts`) are only for external callers. Validate their input with zod too.
- No raw SQL strings built from user input. Use Drizzle's query builder or the `sql` template tag.

**Schema changes**

- Schema changes go through Drizzle migrations: edit `src/db/schema.ts`, run `npm run db:generate`, commit the generated SQL in `drizzle/` with the code that needs it, and apply with `npm run db:migrate`. Never change the database by hand and never edit a migration that has been applied.
- App tables are snake_case plurals with `id`, `created_at` and `updated_at`. `auth_users`, `auth_accounts`, `auth_sessions` and `auth_verification_tokens` belong to Auth.js: do not rename or reuse them. To point at the signed-in user, reference `authUsers.id` (text).

**Next.js 16**

- `cacheComponents` is on. Request-time data (`auth()`, `cookies()`, `headers()`, uncached DB reads) must sit inside a `<Suspense>` boundary, or be cached with `"use cache"`. The `(app)` layout already wraps pages in `<Suspense>` and `RequireSession`.
- `middleware.ts` is now `proxy.ts`. Read `node_modules/next/dist/docs/` when unsure about an API.

**Auth**

- Read the session with `getSession()` / `requireUser()` from `@/lib/session`, inside Server Components and Server Actions. Pages under `(app)` are signed-in only.

**Tests**

- Unit-test pure logic (validation, helpers) with Vitest next to the code (`*.test.ts`). Add a Playwright test in `e2e/` for each new user-facing flow when it can run without external services.

**Glue**

- Work from the story you were given. Its acceptance criteria (Given/When/Then) in `docs/PLAN.md` are the definition of done; its targets list the pages, routes and tables it should touch.
- Glue's MCP server (`.mcp.json`, server `glue`) gives you the story, its ticket and their status. Do not change `glue.json`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
