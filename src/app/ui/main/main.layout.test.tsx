import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRoutesStub } from "react-router";
import { userMock1 } from "@domain/user/user.mock";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { MainLayout } from "./main.layout";
import { ProjectsView } from "./projects/projects.view";

// jsdom implements no matchMedia, and the theme provider reads it on mount.
beforeEach(() => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

// The theme provider sits inside the router, as it does in `root.tsx`.
const renderMainAt = (path: string) => {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <ThemeProvider
          specifiedTheme={Theme.LIGHT}
          specifiedPreference={Preference.SELECTED}
        >
          <MainLayout user={userMock1} />
        </ThemeProvider>
      ),
      children: [
        { path: "projects", Component: () => <ProjectsView /> },
        {
          path: "projects/:projectId/board",
          Component: () => <div>Board content</div>,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={[path]} />);
};

describe("MainLayout", () => {
  it("renders the projects page with no app header", () => {
    const { container } = renderMainAt("/projects");

    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    expect(screen.queryByText("Jira Clone")).not.toBeInTheDocument();
    expect(container.textContent).toBe("Fei");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /^Fei$/
    );
  });

  it("keeps the app header on every other page", () => {
    renderMainAt("/projects/1/board");

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Jira Clone/ })
    ).toBeInTheDocument();
    expect(screen.getByText("Board content")).toBeInTheDocument();
    expect(screen.queryByText("Fei")).not.toBeInTheDocument();
  });
});
