import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/fei");
  await expect(page).toHaveTitle(/Fei/);
});

test("shows the word and nothing else", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("heading", { name: "Fei" })).toBeVisible();
  await expect(page.locator("body")).toHaveText("Fei");
});

test("centers the word on the page", async ({ page }) => {
  await page.goto("/fei");

  const viewport = page.viewportSize();
  const box = await page.getByRole("heading", { name: "Fei" }).boundingBox();

  expect(viewport).not.toBeNull();
  expect(box).not.toBeNull();
  if (!viewport || !box) return;

  const centerX = box.x + box.width / 2;
  const centerY = box.y + box.height / 2;

  expect(Math.abs(centerX - viewport.width / 2)).toBeLessThan(2);
  expect(Math.abs(centerY - viewport.height / 2)).toBeLessThan(2);
});
