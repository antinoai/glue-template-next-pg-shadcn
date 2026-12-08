"use server"

import { AuthError } from "next-auth"

import { signIn } from "@/auth"
import type { ActionState } from "@/lib/action-state"
import { emailSignInSchema } from "@/lib/validation/auth"
import { parseFormData } from "@/lib/validation/form"

export async function signInWithEmail(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseFormData(emailSignInSchema, formData)
  if (!parsed.ok) return parsed.state

  try {
    // Sends the magic link, then redirects to /sign-in/check-email.
    await signIn("resend", { email: parsed.data.email, redirectTo: "/" })
  } catch (error) {
    if (error instanceof AuthError) {
      return { status: "error", message: "We could not send the sign-in link. Try again." }
    }
    throw error // Next.js redirects are thrown and must propagate.
  }
  return { status: "success" }
}

export async function signInWithGitHub() {
  await signIn("github", { redirectTo: "/" })
}
