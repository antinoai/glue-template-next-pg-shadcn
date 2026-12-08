import { MailCheckIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = { title: "Check your email" }

export default function CheckEmailPage() {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <MailCheckIcon className="mx-auto size-8 text-muted-foreground" />
        <CardTitle className="text-xl">Check your email</CardTitle>
        <CardDescription>We sent you a sign-in link. It expires in 24 hours.</CardDescription>
      </CardHeader>
      <CardFooter className="justify-center">
        <Button variant="link" asChild>
          <Link href="/sign-in">Use a different email</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
