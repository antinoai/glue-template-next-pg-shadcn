import { z } from "zod"

export const emailSignInSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
})

export type EmailSignInInput = z.infer<typeof emailSignInSchema>
