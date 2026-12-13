import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import { userMock1 } from "@domain/user/user.mock";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import ProjectsRoute, {
  handle as projectsHandle,
} from "@app/routes/__main/projects";
import { MainLayout } from "./main.layout";

// The layout reads the matched route's handle, so it is mounted in a router
// with the real projects route (its own handle and view) as a child, wrapped
// in the theme provider the app root gives it.
const renderMainLayoutAt = (initialPath: string): void => {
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
          { index: true, element: <div>HOME PAGE</div> },
          {
            path: "projects",
            element: <ProjectsRoute />,
            handle: projectsHandle,
          },
          {
            path: "plain",
            element: <div>PLAIN PAGE</div>,
            handle: { title: "Plain" },
          },
          {
            path: "null-handle",
            element: <div>NULL HANDLE PAGE</div>,
            handle: null,
          },
          {
            path: "visible-header",
            element: <div>VISIBLE HEADER PAGE</div>,
            handle: { hideHeader: false },
          },
        ],
      },
    ],
    { initialEntries: [initialPath] }
  );

  render(<RouterProvider router={router} />);
};

describe("main header", () => {
  it("main header: hidden on the projects route, which opts out through its handle", () => {
    renderMainLayoutAt("/projects");

    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Fei");
  });

  it("main header: rendered on a route with no handle", () => {
    renderMainLayoutAt("/");

    expect(screen.getByRole("banner")).toHaveTextContent("Jira Clone");
    expect(screen.getByText("HOME PAGE")).toBeInTheDocument();
  });

  it("main header: rendered on a route with a null handle", () => {
    renderMainLayoutAt("/null-handle");

    expect(screen.getByRole("banner")).toHaveTextContent("Jira Clone");
  });

  it("main header: rendered on a route whose handle does not hide it", () => {
    renderMainLayoutAt("/visible-header");

    expect(screen.getByRole("banner")).toHaveTextContent("Jira Clone");
  });

  it("main header: rendered on a route with an unrelated handle", () => {
    renderMainLayoutAt("/plain");

    expect(screen.getByRole("banner")).toHaveTextContent("Jira Clone");
  });
});
