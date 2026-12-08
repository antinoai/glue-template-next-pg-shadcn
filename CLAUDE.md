# CLAUDE.md

@AGENTS.md

## Working with Glue

- The approved plan is in `docs/PLAN.md`: use cases, stories and acceptance criteria. Read the story you are working on before you write code, and check every acceptance criterion before you finish.
- `glue.json` links this repository to its Glue project (`projectId`, `planVersion`, `template`). Do not edit it.
- Glue's MCP server is configured in `.mcp.json` as `glue` (`/api/mcp`). Use it to read your ticket, its planned story and targets, and to report progress.
- Conventions that matter most: use shadcn components, every mutation is a Server Action with zod, schema changes go through Drizzle migrations.
