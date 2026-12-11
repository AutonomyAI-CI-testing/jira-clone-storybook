import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeAll, describe, expect, it } from "vitest";
import { userMock1 } from "@domain/user/user.mock";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { MainLayout } from "./main.layout";

// jsdom implements no `window.matchMedia`, which ThemeProvider reads on mount.
beforeAll(() => {
  window.matchMedia = ((query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

// The real app nests MainLayout in root.tsx's ThemeProvider, inside the router.
const renderLayoutAt = (pathname: string) => {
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
        children: [
          { index: true, element: <p>home page</p> },
          { path: "projects", element: <p>projects page</p> },
          { path: "projects/:projectId", element: <p>project page</p> },
        ],
      },
    ],
    { initialEntries: [pathname] }
  );

  return render(<RouterProvider router={router} />);
};

describe("MainLayout", () => {
  it("hides the app header on the projects page", () => {
    renderLayoutAt("/projects");

    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByText("Jira Clone")).toBeNull();
    expect(screen.getByText("projects page")).toBeTruthy();
  });

  it("keeps the app header on the other pages", () => {
    renderLayoutAt("/");

    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByText("Jira Clone")).toBeTruthy();
    expect(screen.getByText("home page")).toBeTruthy();
  });

  it("keeps the app header on a project's own pages", () => {
    renderLayoutAt("/projects/1");

    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByText("Jira Clone")).toBeTruthy();
    expect(screen.getByText("project page")).toBeTruthy();
  });
});
