import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RouteObject } from "react-router";
import { createMemoryRouter, RouterProvider } from "react-router";
import { userMock1 } from "@domain/user/user.mock";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import * as projectsRoute from "@app/routes/__main/projects";
import { MainLayout } from "./main.layout";

// The projects route reaches the database and the session cookie, neither of
// which exists in a DOM test.
vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
  getProjectsSummary: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(),
}));

const renderLayout = (child: RouteObject, initialEntry: string) => {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        element: (
          <ThemeProvider
            specifiedTheme={Theme.LIGHT}
            specifiedPreference={Preference.SELECTED}
          >
            <MainLayout user={userMock1} />
          </ThemeProvider>
        ),
        children: [child],
      },
    ],
    { initialEntries: [initialEntry] }
  );

  return render(<RouterProvider router={router} />);
};

const handlesThatKeepTheHeader: Array<[string, unknown]> = [
  ["no handle", undefined],
  ["a null handle", null],
  ["a handle without hideHeader", {}],
  ["a handle with hideHeader false", { hideHeader: false }],
  ["a handle that is not an object", "hideHeader"],
];

describe("MainLayout", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("hides the app header on the projects route, leaving only the Fei title", () => {
    renderLayout(
      {
        path: "projects",
        handle: projectsRoute.handle,
        Component: projectsRoute.default,
      },
      "/projects"
    );

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
    // The whole header is gone: no logo link, no "Jira Clone" title.
    expect(screen.queryByText("Jira Clone")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("img", { name: "Logo" })).toBeNull();
  });

  it.each(handlesThatKeepTheHeader)(
    "keeps the app header on a route with %s",
    (_label, handle) => {
      renderLayout(
        {
          path: "projects",
          handle,
          Component: () => <p>Project list</p>,
        },
        "/projects"
      );

      expect(screen.getByText("Project list")).toBeTruthy();
      expect(screen.getByText("Jira Clone")).toBeTruthy();
      expect(screen.getByRole("img", { name: "Logo" })).toBeTruthy();
    }
  );
});
