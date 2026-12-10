import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { userMock1 } from "@domain/user/user.mock";
import { MainLayout } from "@app/ui/main/main.layout";
import ProjectsRoute, {
  handle as projectsHandle,
} from "@app/routes/__main/projects";

// The projects route module reaches the database and the session cookie at
// import time; the layout test only needs the route's `handle` and its view.
vi.mock("@infrastructure/db/project", () => ({
  getProjectsSummary: vi.fn(),
  deleteProject: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(),
}));

const MainLayoutRoute = () => (
  <ThemeProvider
    specifiedTheme={Theme.LIGHT}
    specifiedPreference={Preference.SELECTED}
  >
    <MainLayout user={userMock1} />
  </ThemeProvider>
);

const renderLayout = (
  route: Parameters<typeof createRoutesStub>[0][number]["children"]
) => {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: MainLayoutRoute,
      children: route,
    },
  ]);

  return render(<Stub />);
};

describe("MainLayout top bar", () => {
  it("hides the top bar on the projects route, which renders the Fei splash", () => {
    const { container } = renderLayout([
      { index: true, Component: ProjectsRoute, handle: projectsHandle },
    ]);

    expect(container.querySelector("header")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
  });

  it("keeps the top bar on a route that declares no handle", () => {
    renderLayout([{ index: true, Component: () => <p>Board page</p> }]);

    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByText("Board page")).toBeTruthy();
  });

  it("keeps the top bar when the route handle does not ask to hide it", () => {
    renderLayout([
      {
        index: true,
        Component: () => <p>Board page</p>,
        handle: { hideHeader: false },
      },
    ]);

    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByText("Board page")).toBeTruthy();
  });
});
