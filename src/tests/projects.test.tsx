import type { ComponentType } from "react";
import { beforeAll, describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { Outlet, RouterProvider, createMemoryRouter } from "react-router";
import type { RouteObject } from "react-router";
import { User } from "@domain/user/user";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import routesConfig from "@app/routes";

/**
 * These tests drive the real route config from `src/app/routes.ts`, so they
 * cover both what the /projects page renders and which layout wraps it.
 *
 * They live outside `src/app` on purpose: Playwright's `testDir` is `./src/app`
 * and its testMatch also picks up `*.test.tsx`, so a vitest file placed next to
 * the route would be collected by `pnpm test` as an e2e spec.
 */

type RouteConfigEntry = {
  path?: string;
  index?: boolean;
  file?: string;
  children?: RouteConfigEntry[];
};

const routeConfig = routesConfig as RouteConfigEntry[];

const routeModules = import.meta.glob("/src/app/routes/**/*.tsx");

const loggedUser: User = {
  id: "user-1",
  name: "Test User",
  image: undefined,
  color: "#0052cc",
};

// jsdom implements neither matchMedia (the theme provider reads it) nor
// ResizeObserver (the radix controls read it).
beforeAll(() => {
  const mediaQueryList = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });

  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  window.matchMedia = mediaQueryList as unknown as typeof window.matchMedia;
  window.ResizeObserver =
    ResizeObserverStub as unknown as typeof ResizeObserver;
});

// The routes' own loaders read the session cookie and the database. The data
// they need is stubbed here so the test renders what a signed-in person sees.
const loaderDataFor = (file: string) => {
  if (file === "routes/__main.tsx") return { user: loggedUser };
  if (file === "routes/__main/projects/new.tsx") return { users: [loggedUser] };
  return {};
};

const toRouteObject = (entry: RouteConfigEntry): RouteObject => {
  const lazy = async () => {
    const load = routeModules[`/src/app/${entry.file}`];

    if (!load) {
      throw new Error(
        `routes.ts points at a route module that does not exist: ${entry.file}`
      );
    }

    const routeModule = (await load()) as { default: ComponentType };
    const loader = () => loaderDataFor(entry.file as string);

    return { Component: routeModule.default, loader };
  };

  if (entry.index) return { index: true, lazy };

  return {
    path: entry.path,
    children: entry.children?.map(toRouteObject),
    lazy,
  };
};

// `root.tsx` renders <html>, so the router gets the theme provider it wraps the
// app in instead.
const RootRoute = () => (
  <ThemeProvider
    specifiedTheme={Theme.LIGHT}
    specifiedPreference={Preference.SYSTEM}
  >
    <Outlet />
  </ThemeProvider>
);

const renderRoute = (path: string) => {
  const router = createMemoryRouter(
    [{ Component: RootRoute, children: routeConfig.map(toRouteObject) }],
    { initialEntries: [path] }
  );

  return render(<RouterProvider router={router} />);
};

describe("projects page", () => {
  it("shows only Fei, large and green, centred on a black page", async () => {
    const { container } = renderRoute("/projects");

    const heading = await screen.findByRole("heading", { level: 1 });

    expect(heading.textContent).toBe("Fei");
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-9xl",
      "text-font-success"
    );

    const main = heading.closest("main");
    expect(main).not.toBeNull();
    expect(main).toHaveClass(
      "flex",
      "h-full",
      "items-center",
      "justify-center",
      "bg-black"
    );

    // Nothing but Fei on the page: no title, no project list, no app chrome.
    expect(container.textContent).toBe("Fei");
    expect(container.querySelector("header")).toBeNull();
    expect(container.querySelector("a")).toBeNull();
    expect(container.querySelectorAll("img")).toHaveLength(0);
  });

  it("renders outside the app layout, which still wraps the other projects routes", async () => {
    const { container } = renderRoute("/projects/new");

    // The create project panel is still the page...
    expect(await screen.findByText("Description")).toBeInTheDocument();

    // ...and the main layout (header with the logo, theme picker and profile)
    // still wraps the other projects routes. The panel is a modal, so it marks
    // the header aria-hidden; look it up in the DOM instead of by role.
    const header = container.querySelector("header");
    expect(header).not.toBeNull();
    expect(
      within(header as HTMLElement).getByText("Jira Clone")
    ).toBeInTheDocument();

    // The projects page itself is not part of that page.
    expect(screen.queryByText("Fei")).toBeNull();
  });
});
