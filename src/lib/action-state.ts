/**
 * The result every Server Action returns to its form (via `useActionState`).
 * Server Actions never throw for expected failures; they return an error state.
 */
export type ActionState =
  | { status: "idle" }
  | { status: "success"; message?: string }
  | {
      status: "error"
      message: string
      fieldErrors?: Partial<Record<string, string[]>>
    }

export const initialActionState: ActionState = { status: "idle" }
