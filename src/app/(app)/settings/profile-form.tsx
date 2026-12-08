"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { initialActionState } from "@/lib/action-state"

import { updateProfile } from "./actions"

export function ProfileForm({ defaultName }: { defaultName: string }) {
  const [state, formAction, pending] = useActionState(updateProfile, initialActionState)

  useEffect(() => {
    if (state.status === "success") toast.success(state.message ?? "Saved.")
  }, [state])

  const nameErrors = state.status === "error" ? state.fieldErrors?.name : undefined

  return (
    <form action={formAction} className="max-w-md">
      <FieldGroup>
        <Field data-invalid={nameErrors ? true : undefined}>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            name="name"
            defaultValue={defaultName}
            autoComplete="name"
            aria-invalid={nameErrors ? true : undefined}
          />
          <FieldError errors={nameErrors?.map((message) => ({ message }))} />
        </Field>
        <Field orientation="horizontal">
          <Button type="submit" disabled={pending}>
            {pending ? <Spinner /> : null}
            Save
          </Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
