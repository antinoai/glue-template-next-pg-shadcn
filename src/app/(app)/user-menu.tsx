import { NavUser } from "@/components/nav-user"
import { getSession } from "@/lib/session"

/** Reads the session at request time; render it inside <Suspense>. */
export async function UserMenu() {
  const session = await getSession()
  if (!session?.user) return null
  return <NavUser user={session.user} />
}
