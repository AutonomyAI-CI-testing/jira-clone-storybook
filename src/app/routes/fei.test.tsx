import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, test } from "vitest";
import type { ComponentType } from "react";
import type { RouteConfigEntry } from "@react-router/dev/routes";
import routeConfig from "../routes";
import FeiRoute, { meta } from "./fei";

// The route modules a route config entry can point at, keyed by `file`
// ("routes/fei.tsx" is the glob key "./fei.tsx", relative to this file).
const routeModules = import.meta.glob<{ default: ComponentType }>(
  "../routes/*.tsx"
);

const routeModuleFor = (file: string) =>
  routeModules[`./${file.replace("routes/", "")}`];

const collectPaths = (entries: RouteConfigEntry[]): string[] =>
  entries.flatMap((entry) => [
    ...(entry.path ? [entry.path] : []),
    ...collectPaths(entry.children ?? []),
  ]);

describe("fei page", () => {
  test("shows only the word Fei, centered on a white full-page canvas", () => {
    const { container } = render(<FeiRoute />);

    const canvas = container.firstElementChild as HTMLElement;
    expect(canvas).toHaveClass(
      "flex",
      "h-full",
      "w-full",
      "items-center",
      "justify-center",
      "bg-white"
    );
    expect(canvas.childElementCount).toBe(1);

    const wordmark = screen.getByRole("heading", { level: 1, name: "Fei" });
    expect(wordmark).toBeVisible();
    expect(wordmark).toHaveClass(
      "font-primary-black",
      "text-5xl",
      "text-[var(--Red700)]"
    );

    // Nothing else is on the page: no extra text, no decorations.
    expect(container).toHaveTextContent(/^Fei$/);
    expect(container.querySelectorAll("*")).toHaveLength(2);
  });

  test("titles the page Fei", () => {
    const metaArgs = {} as unknown as Parameters<typeof meta>[0];

    expect(meta(metaArgs)).toEqual([{ title: "Fei" }]);
  });

  test("is registered at /fei outside the app shell, and renders the wordmark there", async () => {
    const feiEntry = routeConfig.find((entry) => entry.path === "fei");

    expect(feiEntry?.path).toBe("fei");
    expect(feiEntry?.file).toBe("routes/fei.tsx");
    // The page stands alone: no layout, so the app shell does not wrap it.
    expect(
      collectPaths(routeConfig.flatMap((entry) => entry.children ?? []))
    ).not.toContain("fei");

    const loadFeiRoute = routeModuleFor(feiEntry?.file ?? "");
    expect(loadFeiRoute).toBeTypeOf("function");

    const feiModule = await loadFeiRoute();
    const router = createMemoryRouter(
      [{ path: feiEntry?.path, Component: feiModule.default }],
      {
        initialEntries: ["/fei"],
      }
    );

    const { findByRole } = render(<RouterProvider router={router} />);

    expect(
      await findByRole("heading", { level: 1, name: "Fei" })
    ).toBeVisible();
  });
});
