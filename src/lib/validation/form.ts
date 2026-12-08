import { z } from "zod"

import type { ActionState } from "@/lib/action-state"

export type ParseResult<T> =
  { ok: true; data: T } | { ok: false; state: Extract<ActionState, { status: "error" }> }

/**
 * Validates a FormData payload against a zod schema. Use this at the top of
 * every Server Action: never trust the shape of what the client sends.
 */
export function parseFormData<S extends z.ZodType>(
  schema: S,
  formData: FormData,
): ParseResult<z.infer<S>> {
  const raw = Object.fromEntries(
    [...formData.entries()].filter(([key]) => !key.startsWith("$ACTION")),
  )
  const result = schema.safeParse(raw)
  if (result.success) return { ok: true, data: result.data }
  return {
    ok: false,
    state: {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(result.error).fieldErrors as Partial<Record<string, string[]>>,
    },
  }
}
