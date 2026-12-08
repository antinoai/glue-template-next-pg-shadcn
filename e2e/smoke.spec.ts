import { expect, test } from "@playwright/test"

test("sign-in page renders", async ({ page }) => {
  await page.goto("/sign-in")
  await expect(page.getByText("Sign in", { exact: true })).toBeVisible()
  await expect(page.getByLabel("Email")).toBeVisible()
  await expect(page.getByRole("button", { name: "Email me a sign-in link" })).toBeVisible()
})

test("signed-out visitors are sent to sign-in", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveURL(/\/sign-in/)
})
