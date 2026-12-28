import { test, expect } from "@playwright/test";

test("shows the Fei wordmark in red, centred on a white background", async ({ page }) => {
  await page.goto("/fei");

  const heading = page.getByRole("heading", { name: "Fei", level: 1 });
  await expect(heading).toBeVisible();

  const styles = await heading.evaluate((element) => ({
    color: getComputedStyle(element).color,
    background: getComputedStyle(element.parentElement as HTMLElement).backgroundColor,
    fontSize: getComputedStyle(element).fontSize,
  }));

  // --Red800, the design system's red for text on a light surface.
  expect(styles.color).toBe("rgb(174, 42, 25)");
  expect(styles.background).toBe("rgb(255, 255, 255)");
  // The design system's largest type step (text-5xl).
  expect(styles.fontSize).toBe("48px");
});

test("the word is centred in the viewport", async ({ page }) => {
  await page.goto("/fei");

  const box = await page.getByRole("heading", { name: "Fei", level: 1 }).boundingBox();
  const viewport = page.viewportSize();
  if (!box || !viewport) throw new Error("Fei heading or viewport not measured");

  expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2);
  expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(2);
});

test("the page holds nothing but the word", async ({ page }) => {
  await page.goto("/fei");

  // Reached without a session, and outside the app shell.
  await expect(page).toHaveURL(/\/fei$/);
  await expect(page.getByRole("heading")).toHaveCount(1);
  await expect(page.getByRole("banner")).toHaveCount(0);
  await expect(page.getByRole("navigation")).toHaveCount(0);
});
