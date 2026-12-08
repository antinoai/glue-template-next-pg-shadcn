import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

import * as schema from "./schema"

function databaseUrl(): string {
  const url = process.env.DATABASE_URL
  if (url) return url
  // `next build` evaluates server modules without running queries, so a
  // missing URL is only fatal at runtime. postgres.js never connects until the
  // first query.
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return "postgres://build:build@127.0.0.1:1/build"
  }
  throw new Error(
    "DATABASE_URL is not set. Copy .env.example to .env.local and start Postgres with `docker compose up -d`.",
  )
}

// Reuse one connection pool across hot reloads in development.
const globalForDb = globalThis as unknown as {
  pgClient?: ReturnType<typeof postgres>
}

const client = globalForDb.pgClient ?? postgres(databaseUrl(), { max: 10 })
if (process.env.NODE_ENV !== "production") globalForDb.pgClient = client

export const db = drizzle(client, { schema })
export type Db = typeof db
