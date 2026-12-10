import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Outlet, RouterProvider, createMemoryRouter } from "react-router";
import { Preference, Theme, ThemeProvider } from "@app/store/theme.store";
import { UserId } from "@domain/user/user";
import { userMock1 } from "@domain/user/user.mock";
import { MainLayout } from "@app/ui/main/main.layout";
import ProjectsRoute, { loader } from "@app/routes/__main/projects";
import { getUserSession } from "@app/session-storage/user-storage.server";

// The route only touches the database from its action, which the page's own
// rendering and loader never call, so the module is doubled to keep the test
// off Prisma.
vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(),
}));

type UserSession = Awaited<ReturnType<typeof getUserSession>>;

const userSession = (userId: UserId | null): UserSession => ({
  getUser: () => userId,
  setUser: () => {},
  destroyUser: async () => "",
  commit: async () => "",
});

/**
 * jsdom has no `matchMedia`, and the app's root route wraps every route in the
 * theme provider, which reads it on mount.
 */
const stubMatchMedia = (): void => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
};

/** Renders the real route tree: root (theme provider) → main layout → route. */
const renderPage = (path: string) => {
  const router = createMemoryRouter(
    [
      {
        element: (
          <ThemeProvider
            specifiedTheme={Theme.LIGHT}
            specifiedPreference={Preference.SELECTED}
          >
            <Outlet />
          </ThemeProvider>
        ),
        children: [
          {
            path: "/projects",
            element: <MainLayout user={userMock1} />,
            children: [{ index: true, element: <ProjectsRoute /> }],
          },
          {
            path: "/projects/new",
            element: <MainLayout user={userMock1} />,
            children: [{ index: true, element: <p>New project form</p> }],
          },
        ],
      },
    ],
    { initialEntries: [path] }
  );

  return render(<RouterProvider router={router} />);
};

const callLoader = (): ReturnType<typeof loader> =>
  loader({
    request: new Request("http://localhost/projects"),
    params: {},
    context: {},
  } as Parameters<typeof loader>[0]);

describe("Projects splash page", () => {
  beforeEach(() => {
    stubMatchMedia();
  });

  it("renders nothing but the centered black canvas and the large green Fei", async () => {
    const { container } = renderPage("/projects");

    const heading = await screen.findByRole("heading", {
      level: 1,
      name: "Fei",
    });

    expect(heading).toHaveClass(
      "font-primary-black",
      "text-[10rem]",
      "leading-none",
      "text-[color:var(--Green400)]"
    );

    const canvas = heading.parentElement;
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveClass(
      "flex",
      "flex-1",
      "items-center",
      "justify-center",
      "bg-black"
    );

    // "No extra text, no decorations, no variations": the page is the single
    // heading and nothing else, and the app header is not part of it.
    expect(screen.getAllByRole("heading")).toHaveLength(1);
    expect(container.textContent).toBe("Fei");
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("keeps the app header on the other project routes", async () => {
    renderPage("/projects/new");

    expect(await screen.findByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /jira clone/i })
    ).toBeInTheDocument();
    expect(screen.getByText("New project form")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Fei" })
    ).not.toBeInTheDocument();
  });

  it("redirects a visitor without a session to the login page", async () => {
    vi.mocked(getUserSession).mockResolvedValue(userSession(null));

    const response = await callLoader();

    expect(response).toBeInstanceOf(Response);
    expect((response as Response).headers.get("Location")).toBe("/login");
  });

  it("returns no project data for a signed-in visitor", async () => {
    vi.mocked(getUserSession).mockResolvedValue(userSession(userMock1.id));

    await expect(callLoader()).resolves.toBeNull();
  });
});
