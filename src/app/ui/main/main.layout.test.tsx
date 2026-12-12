import { beforeAll, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { createRoutesStub } from "react-router";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { userMock1 } from "@domain/user/user.mock";
import ProjectsRoute, {
  handle as projectsHandle,
} from "@app/routes/__main/projects";
import { MainLayout } from "./main.layout";

// The route module pulls in the database layer, which this test never drives.
vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
}));

// jsdom has no matchMedia, which the theme provider reads for the system theme.
beforeAll(() => {
  window.matchMedia = ((query: string) => ({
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

const renderMainRoutes = (projectsRouteHandle: unknown) => {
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
        {
          path: "projects",
          Component: ProjectsRoute,
          handle: projectsRouteHandle,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={["/projects"]} />);
};

describe("MainLayout header", () => {
  it("is hidden on the projects screen, which owns the whole viewport", () => {
    renderMainRoutes(projectsHandle);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Fei");
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    expect(screen.queryByText("Jira Clone")).not.toBeInTheDocument();
  });

  it("stays on the main routes that do not opt out", () => {
    renderMainRoutes(undefined);

    expect(screen.getByText("Jira Clone")).toBeInTheDocument();
  });

  it("stays when a route handle does not ask for it to be hidden", () => {
    renderMainRoutes({ hideHeader: false });

    expect(screen.getByText("Jira Clone")).toBeInTheDocument();
  });
});
