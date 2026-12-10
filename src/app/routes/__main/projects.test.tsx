import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";

import ProjectsRoute from "./projects";

// The route module pulls in the Prisma-backed project repository, which needs a
// generated client. The Fei screen never touches it, so stand in for it here.
vi.mock("@infrastructure/db/project", () => ({
  getProjectsSummary: vi.fn(),
  deleteProject: vi.fn(),
}));

const projectsSummary = [
  {
    id: "jira-clone",
    name: "Jira Clone",
    description: "A Jira clone",
    image: "/static/images/project-1.png",
    createdAt: 1,
  },
];

const renderProjectsRoute = (initialEntry: string) => {
  const Stub = createRoutesStub([
    {
      path: "/projects",
      Component: ProjectsRoute,
      loader: () => ({ projectsSummary }),
      children: [
        {
          path: "new",
          Component: () => <p>New project form</p>,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={[initialEntry]} />);
};

describe("Projects route Fei screen", () => {
  it("shows Fei as the only text on the page", async () => {
    renderProjectsRoute("/projects");

    const heading = await screen.findByRole("heading", { level: 1 });

    expect(heading.textContent).toBe("Fei");
    expect(document.body.textContent).toBe("Fei");
  });

  it("paints a black overlay across the whole viewport", async () => {
    renderProjectsRoute("/projects");

    const heading = await screen.findByRole("heading", { level: 1 });
    const overlay = heading.parentElement;

    expect(overlay?.className).toContain("fixed");
    expect(overlay?.className).toContain("inset-0");
    expect(overlay?.className).toContain("bg-black");
    expect(overlay?.className).toContain("z-50");
  });

  it("centers Fei and draws it in the large green display type", async () => {
    renderProjectsRoute("/projects");

    const heading = await screen.findByRole("heading", { level: 1 });
    const overlay = heading.parentElement;

    expect(overlay?.className).toContain("flex");
    expect(overlay?.className).toContain("items-center");
    expect(overlay?.className).toContain("justify-center");

    expect(heading.className).toContain("font-primary-black");
    expect(heading.className).toContain("text-9xl");
    expect(heading.className).toContain("text-font-success");
  });

  it("no longer shows the projects list or the PROJECTS heading", async () => {
    renderProjectsRoute("/projects");

    await screen.findByRole("heading", { level: 1 });

    expect(screen.queryByText("PROJECTS")).toBeNull();
    expect(screen.queryByText("Jira Clone")).toBeNull();
    expect(screen.queryByRole("link", { name: /add project/i })).toBeNull();
  });

  it("still renders nested project routes through its outlet", async () => {
    renderProjectsRoute("/projects/new");

    expect(await screen.findByText("New project form")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
  });
});
