import { beforeAll, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { createRoutesStub } from "react-router";
import ProjectsRoute from "@app/routes/__main/projects";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import {
  ProjectSummary,
  projectToProjectSummary,
} from "@domain/project/project";
import { projectsMock } from "@domain/project/project.mock";
import { userMock1 } from "@domain/user/user.mock";
import { MainLayout } from "./main.layout";

// jsdom does not implement matchMedia, which the app's ThemeProvider reads on
// mount to follow the system theme.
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

const projectsSummary: ProjectSummary[] = projectsMock.map(
  projectToProjectSummary
);

const Layout = () => (
  <ThemeProvider
    specifiedTheme={Theme.LIGHT}
    specifiedPreference={Preference.SELECTED}
  >
    <MainLayout user={userMock1} />
  </ThemeProvider>
);

// The tree the app itself builds: the main layout renders the projects route
// in its outlet.
const renderApp = (initialEntry: string) => {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: Layout,
      children: [
        {
          path: "projects",
          Component: ProjectsRoute,
          loader: () => ({ projectsSummary }),
          children: [
            {
              path: "new",
              Component: () => <p>New project panel</p>,
            },
          ],
        },
        {
          path: "projects/:projectId/board",
          Component: () => <p>Board</p>,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={[initialEntry]} />);
};

describe("MainLayout", () => {
  it("leaves the app header off the Fei page at /projects", async () => {
    renderApp("/projects");

    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(
      /^Fei$/
    );
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
  });

  it("keeps the app header on /projects/new", async () => {
    renderApp("/projects/new");

    expect(await screen.findByRole("banner")).toBeInTheDocument();
    expect(screen.getByText("Jira Clone")).toBeInTheDocument();
  });

  it("keeps the app header on a project board", async () => {
    renderApp("/projects/jira-clone/board");

    expect(await screen.findByRole("banner")).toBeInTheDocument();
  });
});
