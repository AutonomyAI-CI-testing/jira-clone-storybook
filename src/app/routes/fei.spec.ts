import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/fei");
  await expect(page).toHaveTitle(/Fei/);
});

test("page renders only the word Fei, red on white", async ({ page }) => {
  await page.goto("/fei");

  const heading = page.getByRole("heading", { level: 1, name: "Fei" });
  await expect(heading).toBeVisible();

  // The page carries that one word and nothing else.
  const container = heading.locator("..");
  await expect(container).toHaveText("Fei");

  // Fixed white surface and the light-theme danger red (#ae2a19), so the
  // page reads the same in every theme.
  await expect(heading).toHaveCSS("color", "rgb(174, 42, 25)");
  await expect(container).toHaveCSS("background-color", "rgb(255, 255, 255)");
});
