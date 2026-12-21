import { test, expect } from "@playwright/test";

test("page renders", async ({ page }) => {
  await page.goto("/fei");

  await expect(page.getByRole("heading", { name: "Fei" })).toBeVisible();
});

test("shows the word centered on a white background", async ({ page }) => {
  await page.goto("/fei");

  const heading = page.getByRole("heading", { name: "Fei" });
  await expect(heading).toBeVisible();

  const box = await heading.boundingBox();
  const viewport = page.viewportSize();

  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();

  const centerX = box!.x + box!.width / 2;
  const centerY = box!.y + box!.height / 2;

  expect(Math.abs(centerX - viewport!.width / 2)).toBeLessThan(2);
  expect(Math.abs(centerY - viewport!.height / 2)).toBeLessThan(2);

  const background = await heading.evaluate(
    (element) => getComputedStyle(element.parentElement!).backgroundColor
  );

  expect(background).toBe("rgb(255, 255, 255)");
});

test("shows the word in red", async ({ page }) => {
  await page.goto("/fei");

  const heading = page.getByRole("heading", { name: "Fei" });
  await expect(heading).toBeVisible();

  const color = await heading.evaluate((element) => getComputedStyle(element).color);
  const [red, green, blue] = color.match(/\d+/g)!.map(Number);

  expect(red).toBeGreaterThan(green);
  expect(red).toBeGreaterThan(blue);
});

test("shows no other text", async ({ page }) => {
  await page.goto("/fei");

  await expect(page.getByRole("heading", { name: "Fei" })).toBeVisible();

  const text = await page.locator("body").innerText();

  expect(text.trim()).toBe("Fei");
});
