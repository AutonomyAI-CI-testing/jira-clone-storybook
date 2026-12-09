import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { LoaderFunctionArgs } from "react-router";
import { createRoutesStub } from "react-router";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn<() => string | null>(),
  getProjectsSummary: vi.fn<() => Promise<unknown[]>>(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(async () => ({ getUser: mocks.getUser })),
}));

vi.mock("@infrastructure/db/project", () => ({
  getProjectsSummary: mocks.getProjectsSummary,
  deleteProject: vi.fn(),
}));

import ProjectsRoute, { loader } from "@app/routes/__main/projects";

const loaderArgs = (): LoaderFunctionArgs => ({
  request: new Request("http://localhost/projects"),
  url: new URL("http://localhost/projects"),
  pattern: "/projects",
  params: {},
  context: {},
});

describe("projects route", () => {
  it("renders the Fei page from the route itself, with no loader data", () => {
    const Stub = createRoutesStub([
      { path: "/projects", Component: ProjectsRoute },
    ]);
    const { container } = render(<Stub initialEntries={["/projects"]} />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
    expect(container.textContent).toBe("Fei");
  });

  it("still sends a visitor with no session to the login page", async () => {
    mocks.getUser.mockReturnValue(null);

    const response = (await loader(loaderArgs())) as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
  });

  it("hands the page no projects data once a user is signed in", async () => {
    mocks.getUser.mockReturnValue("user-1");

    await expect(loader(loaderArgs())).resolves.toBeNull();
    expect(mocks.getProjectsSummary).not.toHaveBeenCalled();
  });
});
