import { describe, expect, it } from "vitest"

import { emailSignInSchema } from "./auth"
import { parseFormData } from "./form"
import { updateProfileSchema } from "./profile"

function form(entries: Record<string, string>): FormData {
  const data = new FormData()
  for (const [key, value] of Object.entries(entries)) data.append(key, value)
  return data
}

describe("parseFormData", () => {
  it("returns typed data when the input is valid", () => {
    const result = parseFormData(updateProfileSchema, form({ name: "  Ada  " }))
    expect(result).toEqual({ ok: true, data: { name: "Ada" } })
  })

  it("returns field errors when the input is invalid", () => {
    const result = parseFormData(updateProfileSchema, form({ name: "   " }))
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.state.status).toBe("error")
      expect(result.state.fieldErrors?.name).toEqual(["Name is required."])
    }
  })

  it("ignores the framework's $ACTION fields", () => {
    const result = parseFormData(
      emailSignInSchema,
      form({ email: "Ada@Example.com ", $ACTION_ID_abc: "" }),
    )
    expect(result).toEqual({ ok: true, data: { email: "ada@example.com" } })
  })
})
