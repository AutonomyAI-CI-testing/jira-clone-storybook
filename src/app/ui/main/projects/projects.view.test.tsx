import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";

import ProjectsRoute from "@app/routes/__main/projects";
import { ProjectsView } from "./projects.view";

// The route module imports the Prisma-backed data layer and the cookie session.
// Neither is used by the page render these tests drive, and both are server-only.
vi.mock("@infrastructure/db/project", () => ({
  getProjectsSummary: vi.fn(),
  deleteProject: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(),
}));

const splash = () => {
  const heading = screen.getByRole("heading", { level: 1 });
  const container = heading.parentElement;

  if (!container) {
    throw new Error("the heading is not inside the splash container");
  }

  return { heading, container };
};

describe("ProjectsView", () => {
  it("covers the page with a black, centred overlay that holds nothing but the heading", () => {
    const { container } = render(<ProjectsView />);
    const { container: overlay } = splash();

    expect(overlay).toHaveClass(
      "fixed",
      "inset-0",
      "z-50",
      "flex",
      "items-center",
      "justify-center",
      "bg-black"
    );
    expect(overlay.children).toHaveLength(1);
    expect(container.textContent).toBe("Fei");
    expect(screen.queryByText("PROJECTS")).toBeNull();
    expect(screen.queryByText("Add Project")).toBeNull();
  });

  it('writes "Fei" in the large green heading type', () => {
    render(<ProjectsView />);
    const { heading } = splash();

    expect(heading.textContent).toBe("Fei");
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-[10rem]",
      "leading-none",
      "text-[#22a06b]"
    );
  });
});

describe("ProjectsRoute", () => {
  it("renders the splash and still passes through to its child route", () => {
    const Stub = createRoutesStub([
      {
        path: "/projects",
        Component: ProjectsRoute,
        children: [{ path: "new", Component: () => <p>Create project</p> }],
      },
    ]);

    render(<Stub initialEntries={["/projects/new"]} />);

    const { heading, container: overlay } = splash();

    expect(overlay).toHaveClass(
      "fixed",
      "inset-0",
      "z-50",
      "flex",
      "items-center",
      "justify-center",
      "bg-black"
    );
    expect(heading.textContent).toBe("Fei");
    expect(screen.getByText("Create project")).toBeTruthy();
  });
});
