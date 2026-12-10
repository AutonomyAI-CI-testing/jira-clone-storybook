import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRoutesStub, type MetaFunction } from "react-router";
import type { RouteConfigEntry } from "@react-router/dev/routes";
import routes from "../routes";

/**
 * Regression tests for the /fei page: a standalone route that shows only the
 * word "Fei", centred, in large red type on a white background, with no other
 * text and no chrome around it.
 *
 * The page is reached through the real route config in `src/app/routes.ts`, so
 * a /fei that stops being registered, moves to another path or points at
 * another module fails here.
 */

/** The path the request fixes: the page has to be reachable at exactly this URL. */
const FEI_URL = "/fei";

/** The module that serves it, relative to `appDirectory` (src/app). */
const FEI_FILE = "routes/fei.tsx";

type RouteModule = {
  default?: ComponentType;
  meta?: MetaFunction;
};

const appRoutes: RouteConfigEntry[] = routes;

const routeModules = import.meta.glob<RouteModule>(
  "/src/app/routes/**/*.{tsx,ts}"
);

/** The config names route files relative to `appDirectory`, so match on the tail. */
const loadRouteModule = async (file: string): Promise<RouteModule> => {
  const key = Object.keys(routeModules).find((path) =>
    path.endsWith(`/${file}`)
  );
  const load = key ? routeModules[key] : undefined;

  if (!load) {
    throw new Error(
      `routes.ts points at "${file}", which is not a module under src/app`
    );
  }

  return load();
};

/** The route config entry that serves a path, if it is registered at the top level. */
const findTopLevelRoute = (path: string) =>
  appRoutes.find((entry) => entry.path === path);

const requireFeiRoute = (): RouteConfigEntry => {
  const entry = findTopLevelRoute(FEI_URL.slice(1));

  if (!entry) {
    throw new Error(`routes.ts does not register a route at ${FEI_URL}`);
  }

  return entry;
};

const hasPath = (entries: RouteConfigEntry[], path: string): boolean =>
  entries.some(
    (entry) => entry.path === path || hasPath(entry.children ?? [], path)
  );

/** Renders /fei the way the router does: the config picks the component. */
const renderFei = async () => {
  const entry = requireFeiRoute();
  const module = await loadRouteModule(entry.file);

  if (!module.default) {
    throw new Error(`"${entry.file}" has no default component export`);
  }

  const Stub = createRoutesStub([
    { path: entry.path, Component: module.default },
  ]);

  return render(<Stub initialEntries={[FEI_URL]} />);
};

describe("Fei page", () => {
  it("serves /fei as nothing but the word Fei", async () => {
    const { container } = await renderFei();

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Fei");
    // "No extra text": the page is the word, and nothing else.
    expect(container.textContent?.trim()).toBe("Fei");
    // "No decorations": no image, icon, control or page chrome.
    expect(
      container.querySelectorAll(
        "img, svg, picture, canvas, button, a, header, nav, aside, footer"
      )
    ).toHaveLength(0);
  });

  it("centres Fei in large red type on a white background", async () => {
    const { container } = await renderFei();

    const page = container.querySelector("main");

    if (!page) {
      throw new Error("the page has no <main> element");
    }

    // jsdom applies no stylesheet, so the class list the route renders is what
    // carries the look: white behind, and the full-height flex centring that
    // puts the word in the middle of the page.
    expect(page.classList.contains("bg-white")).toBe(true);
    expect(page.classList.contains("flex")).toBe(true);
    expect(page.classList.contains("h-full")).toBe(true);
    expect(page.classList.contains("items-center")).toBe(true);
    expect(page.classList.contains("justify-center")).toBe(true);

    const heading = screen.getByRole("heading", { level: 1 });
    // The red is the palette step the page pins, not the theme's danger text
    // token: the page stays red on white in every theme.
    expect(heading.classList.contains("text-[var(--Red600)]")).toBe(true);
    expect(heading.classList.contains("text-black")).toBe(false);
    expect(heading.classList.contains("text-5xl")).toBe(true);
    expect(heading.classList.contains("font-primary-black")).toBe(true);
  });

  it("registers /fei outside the main layout, so no header or sidebar renders with it", () => {
    const entry = requireFeiRoute();
    expect(entry.file).toBe(FEI_FILE);

    // The main layout is a pathless route with children; /fei must not be one
    // of them, or the page would carry the header and the sidebar.
    const layouts = appRoutes.filter(
      (candidate) =>
        !candidate.path && !candidate.index && candidate.children?.length
    );
    expect(layouts.length).toBeGreaterThan(0);

    for (const layout of layouts) {
      expect(
        hasPath(layout.children ?? [], "fei"),
        `${FEI_URL} is nested under the layout "${layout.file}"`
      ).toBe(false);
    }
  });

  it("titles the page Fei", async () => {
    const entry = requireFeiRoute();
    const module = await loadRouteModule(entry.file);
    const meta = module.meta;

    expect(meta, `"${entry.file}" exports no meta`).toBeDefined();

    const descriptors = meta?.({} as Parameters<MetaFunction>[0]) as
      { title?: string }[] | undefined;

    expect(descriptors?.map((descriptor) => descriptor.title)).toEqual(["Fei"]);
  });

  it("keeps the routes that were already registered", () => {
    // routes.ts is read by every route in the app: adding /fei must leave the
    // others registered where they were.
    const registered = appRoutes.flatMap((entry) =>
      entry.path ? [`${entry.path} → ${entry.file}`] : []
    );

    expect(registered).toEqual(
      expect.arrayContaining([
        "login → routes/login.tsx",
        "action/logout → routes/action/logout.tsx",
        "action/set-theme → routes/action/set-theme.tsx",
      ])
    );
    expect(
      appRoutes.some(
        (entry) => entry.index && entry.file === "routes/index.tsx"
      )
    ).toBe(true);

    const layout = appRoutes.find(
      (entry) => !entry.path && !entry.index && entry.children?.length
    );
    expect(layout?.children?.map((child) => child.path)).toEqual(
      expect.arrayContaining(["projects"])
    );
  });
});
