import type { Metadata } from "next"

import { githubEnabled } from "@/auth"
import { GitHubIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldSeparator } from "@/components/ui/field"

import { signInWithGitHub } from "./actions"
import { EmailSignInForm } from "./email-sign-in-form"

export const metadata: Metadata = { title: "Sign in" }

export default function SignInPage() {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Sign in</CardTitle>
        <CardDescription>We will email you a link to sign in.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <EmailSignInForm />
        {githubEnabled ? (
          <>
            <FieldSeparator>or</FieldSeparator>
            <form action={signInWithGitHub}>
              <Button type="submit" variant="outline" className="w-full">
                <GitHubIcon />
                Continue with GitHub
              </Button>
            </form>
          </>
        ) : null}
      </CardContent>
    </Card>
  )
}
