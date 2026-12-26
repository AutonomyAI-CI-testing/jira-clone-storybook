import { test, expect } from "@playwright/test";

type RenderedStyles = {
  background: string;
  color: string;
  fontSize: number;
};

test("renders only the Fei heading", async ({ page }) => {
  await page.goto("/fei");

  await expect(page.getByRole("heading", { name: "Fei", exact: true })).toBeVisible();
  await expect(page.getByRole("heading")).toHaveCount(1);

  const visibleText = await page.evaluate(() => document.body.innerText);
  expect(visibleText.trim()).toBe("Fei");
});

test("is reachable without a session", async ({ page }) => {
  await page.goto("/fei");

  await expect(page).toHaveURL(/\/fei$/);
  await expect(page.getByRole("heading", { name: "Fei", exact: true })).toBeVisible();
});

test("is white with large red text", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("heading", { name: "Fei", exact: true })).toBeVisible();

  const styles = await page.evaluate((): RenderedStyles => {
    const heading = document.querySelector("h1");
    if (!heading) throw new Error("Expected the page to render an h1");
    const container = heading.parentElement;
    if (!container) throw new Error("Expected the h1 to be wrapped in a container");

    return {
      background: getComputedStyle(container).backgroundColor,
      color: getComputedStyle(heading).color,
      fontSize: parseFloat(getComputedStyle(heading).fontSize),
    };
  });

  expect(styles.background).toBe("rgb(255, 255, 255)");
  // The design system's --Red600, pinned so the page stays identical in
  // every theme.
  expect(styles.color).toBe("rgb(227, 73, 53)");
  expect(styles.fontSize).toBeGreaterThanOrEqual(40);
});
