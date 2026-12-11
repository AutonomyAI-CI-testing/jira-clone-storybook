import { afterEach, describe, expect, it, vi, type Mock } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { createRoutesStub, type LoaderFunctionArgs } from "react-router";
import { userMock1 } from "@domain/user/user.mock";
import { ProjectsView } from "./projects.view";
import ProjectsRoute, { loader } from "@app/routes/__main/projects";
import { getUserSession } from "@app/session-storage/user-storage.server";

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(),
}));

vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const renderAtRoot = (Component: () => JSX.Element) => {
  const Stub = createRoutesStub([{ path: "/", Component }]);
  return render(<Stub initialEntries={["/"]} />);
};

const runLoader = (request: Request) =>
  loader({ request } as unknown as LoaderFunctionArgs);

describe("projects splash view", () => {
  it("shows only Fei, centred on a full-bleed black page, in the semantic display type", () => {
    const { container } = renderAtRoot(ProjectsView);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Fei");
    expect(heading).toHaveClass("font-primary-black", "text-5xl");
    // The colour is the one thing the user has changed since this version (the red
    // danger token became the green success token), so this pins a semantic
    // `text-font-*` token rather than which of the two it is.
    expect(heading).toHaveClass(/^text-font-(danger|success)$/);

    const page = heading.parentElement;
    expect(page).toHaveClass(
      "bg-black",
      "flex",
      "h-full",
      "w-full",
      "items-center",
      "justify-center"
    );

    // "No extra text, no decorations": the page holds the name and nothing else.
    expect(container.textContent).toBe("Fei");
    expect(screen.queryAllByRole("heading")).toHaveLength(1);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("renders the splash through the /projects route", () => {
    renderAtRoot(ProjectsRoute);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Fei");
  });
});

describe("/projects route loader", () => {
  it("redirects to /login when no user is signed in", async () => {
    (getUserSession as Mock).mockResolvedValue({ getUser: () => null });

    const response = (await runLoader(
      new Request("http://localhost/projects")
    )) as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
  });

  it("returns no loader data for a signed-in user", async () => {
    (getUserSession as Mock).mockResolvedValue({
      getUser: () => userMock1.id,
    });

    const result = await runLoader(new Request("http://localhost/projects"));

    expect(result).toBeNull();
  });
});
