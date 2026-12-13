import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import type { LoaderFunctionArgs } from "react-router";
import { projectToProjectSummary } from "@domain/project/project";
import { projectsMock } from "@domain/project/project.mock";
import { getUserSession } from "@app/session-storage/user-storage.server";
import { getProjectsSummary } from "@infrastructure/db/project";
import ProjectsRoute, { loader } from "@app/routes/__main/projects";

vi.mock("@infrastructure/db/project", () => ({
  getProjectsSummary: vi.fn(),
  deleteProject: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(),
}));

type UserSession = Awaited<ReturnType<typeof getUserSession>>;

const sessionFor = (userId: string | null): UserSession => ({
  getUser: () => userId,
  setUser: () => undefined,
  destroyUser: () => Promise.resolve(""),
  commit: () => Promise.resolve(""),
});

const projectsRequest = {
  request: new Request("http://localhost/projects"),
} as LoaderFunctionArgs;

describe("ProjectsRoute", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders the black page with Fei as the heading", () => {
    const { container } = render(<ProjectsRoute />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
    expect((container.firstElementChild as HTMLElement).className).toContain(
      "bg-black"
    );
  });

  test("still sends a visitor with no session to the login page", async () => {
    vi.mocked(getUserSession).mockResolvedValue(sessionFor(null));

    const response = (await loader(projectsRequest)) as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
    expect(getProjectsSummary).not.toHaveBeenCalled();
  });

  test("still loads the projects of the signed in visitor", async () => {
    const projectsSummary = projectsMock.map(projectToProjectSummary);
    vi.mocked(getUserSession).mockResolvedValue(sessionFor("user-1"));
    vi.mocked(getProjectsSummary).mockResolvedValue(projectsSummary);

    const result = await loader(projectsRequest);

    expect(result).toMatchObject({ data: { projectsSummary } });
    expect(getProjectsSummary).toHaveBeenCalledWith("user-1");
  });
});
