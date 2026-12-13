import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userMock1 } from "@domain/user/user.mock";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { ProjectsView } from "@app/ui/main/projects/projects.view";
import { MainLayout } from "./main.layout";

// jsdom has no matchMedia, and the theme store reads it on mount.
beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
});

const renderAt = (path: string) => {
  const Layout = () => (
    <ThemeProvider
      specifiedTheme={Theme.LIGHT}
      specifiedPreference={Preference.SELECTED}
    >
      <MainLayout user={userMock1} />
    </ThemeProvider>
  );

  const Stub = createRoutesStub([
    {
      path: "/",
      Component: Layout,
      children: [
        {
          path: "projects",
          Component: ProjectsView,
          children: [
            { path: "new", Component: () => <p>Create project panel</p> },
          ],
        },
        { path: "board", Component: () => <p>Board</p> },
      ],
    },
  ]);

  return render(<Stub initialEntries={[path]} />);
};

describe("MainLayout", () => {
  it("renders no app header on the projects index", () => {
    renderAt("/projects");

    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByText("Jira Clone")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
  });

  it("keeps the app header on the other pages it wraps", () => {
    renderAt("/board");

    expect(screen.queryByRole("banner")).not.toBeNull();
    expect(screen.getByText("Jira Clone")).not.toBeNull();
  });

  it("keeps the header on the projects subtree, with /projects/new over the Fei screen", () => {
    renderAt("/projects/new");

    // Only the projects index is full-bleed.
    expect(screen.queryByRole("banner")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
    expect(screen.getByText("Create project panel")).not.toBeNull();
  });
});
