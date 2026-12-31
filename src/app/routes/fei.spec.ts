import { test, expect } from "@playwright/test";

test("page renders", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("heading", { name: "Fei", level: 1 })).toBeVisible();
});

test("page shows nothing but the word Fei", async ({ page }) => {
  await page.goto("/fei");

  await expect(page.locator("main")).toHaveText("Fei");
});

test("page is white with large red centered text", async ({ page }) => {
  await page.goto("/fei");

  const main = page.locator("main");
  await expect(main).toHaveCSS("background-color", "rgb(255, 255, 255)");

  const heading = page.getByRole("heading", { name: "Fei", level: 1 });
  await expect(heading).toHaveCSS("color", "rgb(227, 73, 53)");

  const fontSize = await heading.evaluate((element) =>
    parseFloat(getComputedStyle(element).fontSize)
  );
  expect(fontSize).toBeGreaterThanOrEqual(32);

  const box = await heading.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();

  if (!box || !viewport) return;

  expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2);
  expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(2);
});
