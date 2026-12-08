"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { initialActionState } from "@/lib/action-state"

import { signInWithEmail } from "./actions"

export function EmailSignInForm() {
  const [state, formAction, pending] = useActionState(signInWithEmail, initialActionState)
  const emailErrors = state.status === "error" ? state.fieldErrors?.email : undefined
  const formError = state.status === "error" && !state.fieldErrors ? state.message : undefined

  return (
    <form action={formAction}>
      <FieldGroup>
        <Field data-invalid={emailErrors ? true : undefined}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            aria-invalid={emailErrors ? true : undefined}
          />
          <FieldError errors={emailErrors?.map((message) => ({ message }))} />
        </Field>
        {formError ? <FieldError>{formError}</FieldError> : null}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? <Spinner /> : null}
          Email me a sign-in link
        </Button>
      </FieldGroup>
    </form>
  )
}
