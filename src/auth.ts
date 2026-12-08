import { DrizzleAdapter } from "@auth/drizzle-adapter"
import NextAuth from "next-auth"
import type { Provider } from "next-auth/providers"
import GitHub from "next-auth/providers/github"
import Resend from "next-auth/providers/resend"

import { db } from "@/db"
import { authAccounts, authSessions, authUsers, authVerificationTokens } from "@/db/schema"

/** GitHub sign-in is optional: it is on when AUTH_GITHUB_ID is set. */
export const githubEnabled = Boolean(process.env.AUTH_GITHUB_ID)

const providers: Provider[] = [
  // Email magic link. Reads AUTH_RESEND_KEY; the sender comes from AUTH_EMAIL_FROM.
  Resend({ from: process.env.AUTH_EMAIL_FROM ?? "onboarding@resend.dev" }),
]
// Reads AUTH_GITHUB_ID and AUTH_GITHUB_SECRET.
if (githubEnabled) providers.push(GitHub)

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db, {
    usersTable: authUsers,
    accountsTable: authAccounts,
    sessionsTable: authSessions,
    verificationTokensTable: authVerificationTokens,
  }),
  providers,
  session: { strategy: "database" },
  pages: {
    signIn: "/sign-in",
    verifyRequest: "/sign-in/check-email",
  },
  callbacks: {
    session({ session, user }) {
      session.user.id = user.id
      return session
    },
  },
})
