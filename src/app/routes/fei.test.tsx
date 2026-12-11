import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { RouterProvider, createMemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import routes from "../routes";
import { meta } from "./fei";

/**
 * The /fei page is a top-level entry of the app's route table, so a person
 * reaches it on its own, without the app shell around it.
 *
 * The render test drives that route table entry the way the router does -
 * `src/app/routes.ts` names the module, the module is loaded from that name
 * and mounted at that path - so it fails when the entry and the module stop
 * agreeing, not only when the module's markup changes.
 */
const routeModules = import.meta.glob<{ default: ComponentType }>(
  "../routes/**/*.tsx"
);

// Glob keys are relative to the pattern's base directory, so a route table
// entry `routes/fei.tsx` is the module at the key `./fei.tsx`.
const loadRouteModule = (file: string) =>
  routeModules[file.replace(/^routes\//, "./")];

const classesOf = (element: Element) =>
  (element.getAttribute("class") ?? "").split(/\s+/).filter(Boolean).sort();

describe("Fei page", () => {
  it("renders only the centered Fei wordmark on a white page", async () => {
    const entry = routes.find((candidate) => candidate.path === "fei");
    expect(entry?.file).toBe("routes/fei.tsx");
    if (!entry) throw new Error("the route table has no top-level fei entry");

    const loadRoute = loadRouteModule(entry.file);
    expect(loadRoute).toBeTypeOf("function");
    const { default: FeiRoute } = await loadRoute();

    const router = createMemoryRouter(
      [{ path: `/${entry.path}`, Component: FeiRoute }],
      { initialEntries: ["/fei"] }
    );
    render(<RouterProvider router={router} />);

    const heading = await screen.findByRole("heading", {
      level: 1,
      name: "Fei",
    });
    const page = screen.getByRole("main");

    // Centered: the wordmark sits in the middle of a full-height flex page.
    expect(page.contains(heading)).toBe(true);
    expect(classesOf(page)).toEqual([
      "bg-white",
      "flex",
      "items-center",
      "justify-center",
      "min-h-screen",
    ]);
    // Large, in the app's own black weight, painted with the semantic red
    // text token rather than a literal colour.
    expect(classesOf(heading)).toEqual([
      "font-primary-black",
      "text-9xl",
      "text-font-danger",
    ]);
    // No extra text, no decorations: the page holds the wordmark and
    // nothing else.
    expect(document.body.textContent).toBe("Fei");
    expect(page.children).toHaveLength(1);
    expect(page.firstElementChild).toBe(heading);
  });

  it("titles the page Fei", () => {
    expect(meta({} as unknown as Parameters<typeof meta>[0])).toEqual([
      { title: "Fei" },
    ]);
  });
});
