import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { createRoutesStub } from "react-router";
import { userMock1 } from "@domain/user/user.mock";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { MainLayout } from "./main.layout";

// jsdom has no matchMedia; the theme provider reads it on mount.
beforeAll(() => {
  vi.stubGlobal(
    "matchMedia",
    (query: string): MediaQueryList =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList
  );
});

afterEach(cleanup);

afterAll(() => {
  vi.unstubAllGlobals();
});

const renderLayoutAt = (pathname: string) => {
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
        { path: "projects", Component: () => <p>projects page</p> },
        { path: "board", Component: () => <p>board page</p> },
      ],
    },
  ]);

  return render(<Stub initialEntries={[pathname]} />);
};

describe("main layout", () => {
  it("renders no app header on /projects", () => {
    renderLayoutAt("/projects");

    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByRole("link", { name: /Jira Clone/ })).toBeNull();
    // The route's own content is still mounted below the layout.
    expect(screen.getByText("projects page")).toBeInTheDocument();
  });

  it("keeps the app header on the other routes", () => {
    renderLayoutAt("/board");

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Jira Clone/ })
    ).toBeInTheDocument();
    expect(screen.getByText("board page")).toBeInTheDocument();
  });
});
