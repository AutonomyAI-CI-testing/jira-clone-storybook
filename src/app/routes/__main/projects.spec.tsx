import { render, screen } from "@testing-library/react";
import type { LoaderFunctionArgs } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userMock1 } from "@domain/user/user.mock";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  getProjectsSummary: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: async () => ({ getUser: mocks.getUser }),
}));

vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
  getProjectsSummary: mocks.getProjectsSummary,
}));

import ProjectsRoute, { loader } from "./projects";

const loaderArgs = (): LoaderFunctionArgs => {
  const request = new Request("http://localhost:3000/projects");

  return {
    request,
    url: new URL(request.url),
    pattern: "/projects",
    params: {},
    context: {},
  };
};

describe("projects route", () => {
  beforeEach(() => {
    mocks.getUser.mockReset();
    mocks.getProjectsSummary.mockReset();
  });

  it("sends a visitor with no session to the login page", async () => {
    mocks.getUser.mockReturnValue(null);

    const response = (await loader(loaderArgs())) as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
    expect(mocks.getProjectsSummary).not.toHaveBeenCalled();
  });

  it("loads no projects for a logged in user", async () => {
    mocks.getUser.mockReturnValue(userMock1.id);

    await expect(loader(loaderArgs())).resolves.toBeNull();
    expect(mocks.getProjectsSummary).not.toHaveBeenCalled();
  });

  it("renders the Fei page, with no projects list and no Add Project control", () => {
    render(<ProjectsRoute />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
    expect(screen.queryByText("PROJECTS")).toBeNull();
    expect(screen.queryByText("Add Project")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
