"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

import { db } from "@/db"
import { authUsers } from "@/db/schema"
import type { ActionState } from "@/lib/action-state"
import { requireUser } from "@/lib/session"
import { parseFormData } from "@/lib/validation/form"
import { updateProfileSchema } from "@/lib/validation/profile"

/**
 * Example of the mutation pattern used across the app:
 * 1. check who is calling, 2. validate input with zod, 3. write through Drizzle,
 * 4. revalidate what changed, 5. return an ActionState (never throw for expected errors).
 */
export async function updateProfile(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser()

  const parsed = parseFormData(updateProfileSchema, formData)
  if (!parsed.ok) return parsed.state

  await db
    .update(authUsers)
    .set({ name: parsed.data.name, updatedAt: new Date() })
    .where(eq(authUsers.id, user.id))

  revalidatePath("/", "layout")
  return { status: "success", message: "Profile updated." }
}
