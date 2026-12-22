import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/fei");
  await expect(page).toHaveTitle(/Fei/);
});

test("shows only the word Fei on a white page", async ({ page }) => {
  await page.goto("/fei");

  const word = page.getByRole("heading", { name: "Fei" });
  await expect(word).toBeVisible();

  // The word is the whole page: no header, nav or other copy.
  await expect(page.locator("body")).toHaveText("Fei");
  await expect(page.getByRole("link")).toHaveCount(0);
  await expect(page.getByRole("button")).toHaveCount(0);
});

test("centers the word, in red on a white page", async ({ page }) => {
  await page.goto("/fei");

  const word = page.getByRole("heading", { name: "Fei" });
  await expect(word).toBeVisible();

  const box = await word.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();

  const wordCenterX = box!.x + box!.width / 2;
  const wordCenterY = box!.y + box!.height / 2;
  expect(Math.abs(wordCenterX - viewport!.width / 2)).toBeLessThan(2);
  expect(Math.abs(wordCenterY - viewport!.height / 2)).toBeLessThan(2);

  const background = await word.evaluate(
    (node) => getComputedStyle(node.parentElement!).backgroundColor
  );
  expect(background).toBe("rgb(255, 255, 255)");

  // The light theme's status red (Red600).
  const color = await word.evaluate((node) => getComputedStyle(node).color);
  expect(color).toBe("rgb(227, 73, 53)");
});
