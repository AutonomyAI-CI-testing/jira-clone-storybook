import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";
import ProjectsRoute, { loader } from "@app/routes/__main/projects";
import { ProjectsView } from "@app/ui/main/projects/projects.view";

/**
 * The projects page is a black surface with a large red "Fei" on it and nothing
 * else: no heading of its own, no add-project button, no project cards. The
 * route's loader still returns the projects, and none of them may reach the
 * screen.
 */
const { session, projectsSummary } = vi.hoisted(() => ({
  session: { userId: "user-1" as string | null },
  projectsSummary: [
    {
      id: "00000000-0000-0000-0000-000000000001",
      name: "JIRA Clone",
      description: "Software project",
      image: "default-project.png",
      createdAt: 1672574400000,
    },
  ],
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(async () => ({
    getUser: () => session.userId,
    setUser: vi.fn(),
    destroyUser: vi.fn(),
    commit: vi.fn(),
  })),
}));

vi.mock("@infrastructure/db/project", () => ({
  getProjectsSummary: vi.fn(async () => projectsSummary),
  deleteProject: vi.fn(async () => undefined),
}));

const renderProjectsRoute = () => {
  const Stub = createRoutesStub([
    { path: "/projects", Component: ProjectsRoute, loader },
    { path: "/login", Component: () => <p>Select login user</p> },
  ]);

  return render(<Stub initialEntries={["/projects"]} />);
};

describe("projects page Fei screen", () => {
  it("shows only the word Fei, large and red, on a full screen black surface", () => {
    const { container } = render(<ProjectsView />);

    expect(container.textContent).toBe("Fei");

    const surface = container.firstElementChild as HTMLElement;
    expect(surface.className).toContain("bg-black");
    expect(surface.className).toContain("fixed");
    expect(surface.className).toContain("inset-0");
    expect(surface.className).toContain("flex");
    expect(surface.className).toContain("items-center");
    expect(surface.className).toContain("justify-center");

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Fei");
    expect(heading.className).toContain("font-primary-black");
    expect(heading.className).toContain("text-9xl");

    // The word is painted with the palette's 600-step token the user asked for:
    // red in this version, green after the later "change Fei font color to be
    // green" request. Both are accepted; a literal hex, any other colour, or no
    // colour class at all fails.
    const colorClass = heading.className
      .split(" ")
      .find((name) => name.startsWith("text-[var(--"));
    expect(["text-[var(--Red600)]", "text-[var(--Green600)]"]).toContain(
      colorClass
    );

    expect(container.querySelectorAll("img, svg, button, a")).toHaveLength(0);
  });

  it("shows the Fei screen on the projects route even though the loader returns projects", async () => {
    const { container } = renderProjectsRoute();

    expect(
      await screen.findByRole("heading", { level: 1, name: "Fei" })
    ).toBeTruthy();
    expect(container.textContent).toBe("Fei");
    expect(screen.queryByText("Add Project")).toBeNull();
    expect(screen.queryByText("JIRA Clone")).toBeNull();
  });

  it("sends a visitor without a session to login instead of the Fei screen", async () => {
    session.userId = null;

    try {
      renderProjectsRoute();

      expect(await screen.findByText("Select login user")).toBeTruthy();
      expect(screen.queryByRole("heading", { level: 1, name: "Fei" })).toBeNull();
    } finally {
      session.userId = "user-1";
    }
  });
});
