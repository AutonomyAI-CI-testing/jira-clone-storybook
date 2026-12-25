import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/fei");
  await expect(page).toHaveTitle("Fei");
});

test("shows only the word Fei", async ({ page }) => {
  await page.goto("/fei");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Fei");
  // Nothing else is on the page: no extra copy, no decoration.
  await expect(page.locator("body")).toHaveText(/^\s*Fei\s*$/);
});

test("centers Fei on the page", async ({ page }) => {
  await page.goto("/fei");

  const box = await page.getByRole("heading", { level: 1 }).boundingBox();
  const viewport = page.viewportSize();
  if (!box || !viewport) throw new Error("The heading has no box to measure");

  expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2);
  expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(2);
});

test("stays white with red text, whatever theme is active", async ({ page }) => {
  await page.goto("/fei");

  const pageBackground = () =>
    page.locator("main").evaluate((el) => getComputedStyle(el).backgroundColor);
  const textColor = () =>
    page.getByRole("heading", { level: 1 }).evaluate((el) => getComputedStyle(el).color);

  // The project's red text token on its light value, #ae2a19.
  expect(await pageBackground()).toBe("rgb(255, 255, 255)");
  expect(await textColor()).toBe("rgb(174, 42, 25)");

  // The page is deliberately outside the themed shell, so switching theme
  // must not repaint it.
  await page.evaluate(() => document.documentElement.classList.add("dark"));

  expect(await pageBackground()).toBe("rgb(255, 255, 255)");
  expect(await textColor()).toBe("rgb(174, 42, 25)");
});
