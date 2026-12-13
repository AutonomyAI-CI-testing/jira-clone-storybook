import "@testing-library/jest-dom/vitest";

import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { RouterProvider, createMemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import routeConfig from "../routes";

interface RouteEntry {
  path?: string;
  file?: string;
  index?: boolean;
  children?: RouteEntry[];
}

const config = routeConfig as RouteEntry[];

const feiRoute = config.find((entry) => entry.path === "fei");

// Route files are named relative to the app directory, which is where the
// router loads them from.
const APP_DIRECTORY = "/src/app";

const routeModules = import.meta.glob("/src/app/routes/**/*.tsx") as Record<
  string,
  () => Promise<{ default: ComponentType }>
>;

async function renderFeiPage() {
  const loadRouteModule = feiRoute?.file
    ? routeModules[`${APP_DIRECTORY}/${feiRoute.file}`]
    : undefined;

  if (!loadRouteModule) {
    throw new Error(
      `No route module registered for "${String(feiRoute?.file)}"`
    );
  }

  const { default: FeiPage } = await loadRouteModule();

  const router = createMemoryRouter(
    [{ path: feiRoute?.path, Component: FeiPage }],
    { initialEntries: ["/fei"] }
  );

  render(<RouterProvider router={router} />);
}

describe("fei page", () => {
  it("registers a standalone Fei page at /fei, alongside the existing routes", () => {
    expect(feiRoute).toBeDefined();
    expect(feiRoute?.children).toBeUndefined();

    // Top level, so it renders without the __main layout's chrome.
    const layoutChildren = config.flatMap((entry) => entry.children ?? []);
    expect(layoutChildren.some((entry) => entry.path === "fei")).toBe(false);

    // An added entry: the routes that were already registered still are.
    expect(config.some((entry) => entry.index === true)).toBe(true);
    expect(config.some((entry) => entry.path === "login")).toBe(true);
  });

  it("shows only Fei, centred on a white page in large red type", async () => {
    await renderFeiPage();

    const heading = screen.getByRole("heading", { name: "Fei" });
    expect(heading).toBeInTheDocument();

    const canvas = heading.parentElement as HTMLElement;
    expect(canvas).toHaveClass("bg-white", "flex", "flex-center", "h-full");
    // Literal white, never the theme's surface token.
    expect(canvas.className).not.toMatch(/elevation|text-font/);

    expect(heading).toHaveClass(
      "text-8xl",
      "text-[var(--Red700)]",
      "font-primary-black"
    );
    // The raw palette red, not the theme's danger token: font-danger resolves
    // to a pale Red300 on dark, lava and lime, which washes out on white.
    expect(heading.className).not.toMatch(/text-font-danger/);

    // Nothing else: no extra text, no chrome, no other element at all.
    expect(document.body.textContent).toBe("Fei");
    expect(canvas.childElementCount).toBe(1);
    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryByRole("complementary")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });
});
