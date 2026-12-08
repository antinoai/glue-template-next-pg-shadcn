// Database schema: the single source of truth for Drizzle and drizzle-kit.
//
// The Auth.js tables live in ./auth-schema and are re-exported here. Keep this
// re-export as the first line of the file: when Glue scaffolds a project from
// this template it rewrites this file with the approved plan's tables and keeps
// this line on top.
//
// Change the schema here, then run `npm run db:generate` to write a migration
// into drizzle/ and `npm run db:migrate` to apply it. Never edit the database by hand.
export * from "./auth-schema"
