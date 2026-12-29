import { test, expect } from "@playwright/test";

test("shows the word Fei and nothing else", async ({ page }) => {
  await page.goto("/fei");

  await expect(page.getByRole("heading", { name: "Fei", level: 1 })).toBeVisible();

  // The page is meant to hold this one word: no app shell, no other copy.
  await expect(page.getByRole("banner")).toHaveCount(0);
  await expect(page.getByRole("navigation")).toHaveCount(0);
  await expect(page.getByRole("link")).toHaveCount(0);

  const visibleText = await page.evaluate(() => document.body.innerText.trim());
  expect(visibleText).toBe("Fei");
});

test("paints a white background with large red text", async ({ page }) => {
  await page.goto("/fei");

  const heading = page.getByRole("heading", { name: "Fei" });
  // The design system's red for text (text-font-danger) in the light theme.
  await expect(heading).toHaveCSS("color", "rgb(174, 42, 25)");
  await expect(heading).toHaveCSS("font-size", "48px");

  // The white surface is the wrapper, and it fills the viewport.
  const wrapper = await heading.evaluate((element) => {
    const parent = element.parentElement as HTMLElement;
    const styles = getComputedStyle(parent);
    return {
      backgroundColor: styles.backgroundColor,
      height: parent.getBoundingClientRect().height,
    };
  });

  expect(wrapper.backgroundColor).toBe("rgb(255, 255, 255)");
  expect(wrapper.height).toBeGreaterThanOrEqual(page.viewportSize()!.height);
});

test("centres the word in the viewport", async ({ page }) => {
  await page.goto("/fei");

  const box = await page.getByRole("heading", { name: "Fei" }).boundingBox();
  const viewport = page.viewportSize()!;

  expect(box).not.toBeNull();
  expect(Math.abs(box!.x + box!.width / 2 - viewport.width / 2)).toBeLessThan(2);
  expect(Math.abs(box!.y + box!.height / 2 - viewport.height / 2)).toBeLessThan(2);
});
