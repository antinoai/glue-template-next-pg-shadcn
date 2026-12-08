import "server-only"

import { redirect } from "next/navigation"
import { connection } from "next/server"
import { cache } from "react"

import { auth } from "@/auth"

/**
 * The current session, read once per request. Call it inside a <Suspense>
 * boundary: it is request-time data.
 */
export const getSession = cache(async () => {
  // Auth.js generates random values while it reads the session; tell Next.js
  // this is request-time work so it is never part of a prerender.
  await connection()
  return auth()
})

/** The signed-in user, or a redirect to /sign-in. */
export async function requireUser() {
  const session = await getSession()
  if (!session?.user?.id) redirect("/sign-in")
  return session.user as typeof session.user & { id: string }
}
