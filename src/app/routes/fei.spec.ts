import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/fei");
  await expect(page).toHaveTitle("Fei");
});

test("page renders", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("heading", { name: "Fei" })).toBeVisible();
});
