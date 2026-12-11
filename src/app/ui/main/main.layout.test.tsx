import { test, expect, beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { userMock1 } from "@domain/user/user.mock";
import { ThemeProvider, Theme, Preference } from "@app/store/theme.store";
import ProjectsRoute, {
  handle as projectsHandle,
} from "@app/routes/__main/projects";
import { MainLayout } from "./main.layout";

// The header reads the theme, whose provider listens for the colour-scheme
// media query, which jsdom does not implement.
beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

const Layout = () => (
  <ThemeProvider
    specifiedTheme={Theme.LIGHT}
    specifiedPreference={Preference.SELECTED}
  >
    <MainLayout user={userMock1} />
  </ThemeProvider>
);

const renderLayoutWith = (
  child: Parameters<typeof createRoutesStub>[0][number]
) => {
  const Stub = createRoutesStub([
    { path: "/", Component: Layout, children: [child] },
  ]);
  render(<Stub />);
};

test("renders the projects page without the app header", () => {
  renderLayoutWith({
    index: true,
    Component: ProjectsRoute,
    handle: projectsHandle,
  });

  expect(screen.queryByRole("banner")).toBeNull();
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
});

test("keeps the app header on a route that declares no handle", () => {
  renderLayoutWith({
    index: true,
    Component: () => <div>page content</div>,
  });

  expect(screen.getByRole("banner")).toBeTruthy();
  expect(screen.getByText("page content")).toBeTruthy();
});

test("keeps the app header on a route whose handle is not about the layout", () => {
  renderLayoutWith({
    index: true,
    Component: () => <div>board content</div>,
    handle: { breadcrumb: "Board" },
  });

  expect(screen.getByRole("banner")).toBeTruthy();
  expect(screen.getByText("board content")).toBeTruthy();
});
