import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeAll, describe, expect, it, vi } from "vitest";
import ProjectsRoute, {
  handle as projectsHandle,
} from "@app/routes/__main/projects";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { userMock1 } from "@domain/user/user.mock";
import { MainLayout } from "./main.layout";

beforeAll(() => {
  // jsdom has no matchMedia, and ThemeProvider reads the system preference on
  // mount. The theme itself is pinned, so the stub only has to answer.
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }));
});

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
        handle: projectsHandle,
      },
      {
        path: "plain",
        Component: () => <p>Plain page</p>,
      },
    ],
  },
]);

const renderLayoutAt = (path: string): HTMLElement => {
  const { container } = render(<Stub initialEntries={[path]} />);
  return container;
};

describe("MainLayout", () => {
  it("hides the header on the full bleed projects route and renders the Fei splash", () => {
    const container = renderLayoutAt("/projects");

    expect(container.querySelector("header")).toBeNull();
    expect(screen.queryByText("Jira Clone")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
  });

  it("keeps the header on routes that are not full bleed", () => {
    const container = renderLayoutAt("/plain");

    const header = container.querySelector("header");
    expect(header).not.toBeNull();
    expect(within(header as HTMLElement).getByText("Jira Clone")).toBeTruthy();
    expect(screen.getByText("Plain page")).toBeTruthy();
  });
});
