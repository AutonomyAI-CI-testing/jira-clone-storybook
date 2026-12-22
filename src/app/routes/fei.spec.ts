import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/fei");
  await expect(page).toHaveTitle("Fei");
});

test("page renders the wordmark", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("heading", { name: "Fei", level: 1 })).toBeVisible();
});

test("page shows nothing but the wordmark", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("heading")).toHaveCount(1);
  await expect(page.getByRole("link")).toHaveCount(0);
  await expect(page.getByRole("button")).toHaveCount(0);
});
