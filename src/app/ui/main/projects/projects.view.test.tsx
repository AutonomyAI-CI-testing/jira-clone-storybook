import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import ProjectsRoute from "@app/routes/__main/projects";

import { ProjectsView } from "./projects.view";

// The projects route only wires the view in; its loader/action hit the database.
vi.mock("@infrastructure/db/project", () => ({
  getProjectsSummary: vi.fn(),
  deleteProject: vi.fn(),
}));

const expectFeiSurface = (container: HTMLElement): void => {
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent).toBe("Fei");

  const surface = heading.parentElement;
  expect(surface).toBe(container.firstElementChild);
  expect(Array.from(surface?.classList ?? [])).toEqual(
    expect.arrayContaining([
      "fixed",
      "inset-0",
      "z-20",
      "flex",
      "items-center",
      "justify-center",
      "bg-black",
    ])
  );
  expect(Array.from(heading.classList)).toEqual(
    expect.arrayContaining([
      "font-primary-black",
      "leading-none",
      "text-[clamp(5rem,18vw,12rem)]",
      "text-[color:var(--Green600)]",
    ])
  );
};

describe("ProjectsView", () => {
  it("renders only the word Fei centred on a black full-screen surface", () => {
    const { container } = render(<ProjectsView />);

    expectFeiSurface(container);
  });

  it("renders nothing but Fei: no page heading, no add-project control, no project list", () => {
    const { container } = render(<ProjectsView />);

    expect(container.textContent).toBe("Fei");
    expect(Array.from(container.querySelectorAll("*"))).toHaveLength(2);
    expect(screen.queryByRole("heading", { name: "PROJECTS" })).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });
});

describe("ProjectsRoute", () => {
  it("renders the Fei surface for the projects page", () => {
    const { container } = render(<ProjectsRoute />);

    expectFeiSurface(container);
    expect(container.textContent).toBe("Fei");
  });
});
