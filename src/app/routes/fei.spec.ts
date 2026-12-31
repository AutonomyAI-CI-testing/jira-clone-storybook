import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("/fei");
  await expect(page).toHaveTitle(/Fei/);
});

test("page renders", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("heading", { name: "Fei" })).toBeVisible();
});

test("renders the heading alone, without the app header", async ({ page }) => {
  await page.goto("/fei");
  await expect(page.getByRole("banner")).toHaveCount(0);
});

test("shows red text on a white background", async ({ page }) => {
  await page.goto("/fei");

  const heading = page.getByRole("heading", { name: "Fei" });
  const pageBody = heading.locator("..");

  await expect(heading).toHaveCSS("color", "rgb(174, 42, 25)");
  await expect(heading).toHaveCSS("font-size", "48px");
  await expect(pageBody).toHaveCSS("background-color", "rgb(255, 255, 255)");
});
