import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { ProjectsView } from "@app/ui/main/projects/projects.view";

// Renders the view the way the route tree does, so the nested `/projects/new`
// panel has somewhere to render through the view's `Outlet`.
const renderProjects = (initialEntries: string[] = ["/projects"]) => {
  const Stub = createRoutesStub([
    {
      path: "/projects",
      Component: ProjectsView,
      children: [
        {
          path: "new",
          Component: () => <p>Create project panel</p>,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={initialEntries} />);
};

const classesOf = (element: Element): string[] =>
  element.className.split(/\s+/);

const getSurface = (): Element => {
  const heading = screen.getByRole("heading", { level: 1 });
  const surface = heading.parentElement;

  if (!surface) {
    throw new Error("The Fei heading is not inside a surface element");
  }

  return surface;
};

describe("ProjectsView", () => {
  it("shows the word Fei and nothing else on the page", () => {
    const { container } = renderProjects();

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
    expect(container.textContent).toBe("Fei");
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("fills the page with a black surface and centres the word", () => {
    renderProjects();

    expect(classesOf(getSurface())).toEqual(
      expect.arrayContaining([
        "fixed",
        "left-0",
        "top-0",
        "z-20",
        "flex",
        "h-full",
        "w-full",
        "items-center",
        "justify-center",
        "bg-black",
      ])
    );
  });

  it("renders the word large and green", () => {
    renderProjects();

    expect(classesOf(screen.getByRole("heading", { level: 1 }))).toEqual(
      expect.arrayContaining([
        "text-9xl",
        "text-[var(--Green600)]",
        "font-primary-black",
      ])
    );
  });

  it("keeps the nested /projects/new panel route rendering", () => {
    renderProjects(["/projects/new"]);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
    expect(screen.getByText("Create project panel")).toBeTruthy();
  });
});
