import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import type { ComponentType } from "react";
import {
  Outlet,
  RouterProvider,
  createMemoryRouter,
  type MetaFunction,
  type RouteObject,
} from "react-router";
import type { RouteConfigEntry } from "@react-router/dev/routes";
import { describe, expect, it } from "vitest";

import routeConfig from "../routes";

type RouteModule = {
  default: ComponentType;
  meta?: MetaFunction;
};

// `src/app/routes.ts` names every route by the file that implements it, and the
// framework turns that name into a module. Resolving the name the same way here
// keeps the test on the app's own wiring: /fei answers only while `routes.ts`
// still points at `routes/fei.tsx`.
const routeModules = import.meta.glob<RouteModule>("./**/*.tsx");

function findRouteEntry(
  entries: RouteConfigEntry[],
  path: string
): RouteConfigEntry | undefined {
  for (const entry of entries) {
    if (entry.path === path) return entry;
    const inChildren = entry.children
      ? findRouteEntry(entry.children, path)
      : undefined;
    if (inChildren) return inChildren;
  }
  return undefined;
}

function loadRouteModule(entry: RouteConfigEntry): Promise<RouteModule> {
  const load = routeModules[`./${entry.file.replace(/^routes\//, "")}`];
  if (!load) {
    throw new Error(
      `The route table points at "${entry.file}", which has no route module`
    );
  }
  return load();
}

/** The module the app's route table serves at `/fei`. */
function feiRouteModule(): Promise<RouteModule> {
  const entry = findRouteEntry(routeConfig, "fei");
  if (!entry) {
    throw new Error('The app route table has no route at path "fei"');
  }
  return loadRouteModule(entry);
}

function toRouteObject(entry: RouteConfigEntry): RouteObject {
  const lazy = async () => ({
    Component: (await loadRouteModule(entry)).default,
  });

  if (entry.index) return { index: true, lazy };

  return {
    path: entry.path,
    lazy,
    children: entry.children?.map(toRouteObject),
  };
}

function AppShell() {
  return <Outlet />;
}

const appRoutes: RouteObject[] = [
  { Component: AppShell, children: routeConfig.map(toRouteObject) },
];

async function renderFeiPage() {
  const router = createMemoryRouter(appRoutes, { initialEntries: ["/fei"] });
  const view = render(<RouterProvider router={router} />);
  const heading = await screen.findByRole("heading", { level: 1 });
  return { ...view, heading };
}

describe("Fei page", () => {
  it("Fei page: is served at /fei by the app's own route table", async () => {
    const { container, heading } = await renderFeiPage();

    expect(heading).toHaveTextContent(/^Fei$/);
    // "No extra text": the page shows the word and nothing else.
    expect(container.textContent).toBe("Fei");
  });

  it("Fei page: shows the word centred on a white surface in the large red heading font", async () => {
    const { heading } = await renderFeiPage();
    const surface = heading.parentElement;

    expect(surface).not.toBeNull();
    expect(surface).toHaveClass(
      "flex",
      "h-full",
      "items-center",
      "justify-center",
      "bg-elevation-surface"
    );
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-5xl",
      "text-font-danger"
    );
  });

  it("Fei page: titles the document Fei", async () => {
    const { meta } = await feiRouteModule();

    expect(meta).toBeDefined();
    const descriptors = meta!({} as Parameters<MetaFunction>[0]);

    expect(descriptors).toContainEqual({ title: "Fei" });
    // A route's meta replaces the root's, so the page declares the tags the
    // document needs on its own.
    expect(descriptors).toContainEqual({ charSet: "utf-8" });
    expect(descriptors).toContainEqual({
      name: "viewport",
      content: "width=device-width,initial-scale=1",
    });
  });
});
