import { requireUser } from "@/lib/session"

/** Renders its children only for a signed-in user; otherwise redirects to /sign-in. */
export async function RequireSession({ children }: { children: React.ReactNode }) {
  await requireUser()
  return children
}
