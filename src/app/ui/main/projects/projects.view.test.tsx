import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import { ProjectsView } from "./projects.view";

// The view renders an <Outlet />, so it is mounted through a router the same
// way the projects route mounts it.
const renderProjectsView = (initialPath: string): HTMLElement => {
  const router = createMemoryRouter(
    [
      {
        path: "/projects",
        element: <ProjectsView />,
        children: [{ path: "new", element: <div>CREATE PROJECT FORM</div> }],
      },
    ],
    { initialEntries: [initialPath] }
  );

  const { container } = render(<RouterProvider router={router} />);
  return container.firstElementChild as HTMLElement;
};

describe("Fei screen", () => {
  it("Fei screen: shows only the large green Fei heading centred on a black page", () => {
    const projectsPage = renderProjectsView("/projects");

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Fei");
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-9xl",
      "text-[#22a06b]"
    );
    expect(heading.parentElement).toHaveClass(
      "flex",
      "flex-1",
      "items-center",
      "justify-center"
    );

    expect(projectsPage).toHaveClass(
      "flex",
      "h-full",
      "w-full",
      "flex-col",
      "bg-black"
    );
    expect(projectsPage.textContent?.trim()).toBe("Fei");
    expect(projectsPage.querySelector("img, svg")).toBeNull();
  });

  it("Fei screen: keeps rendering the nested project route inside it", () => {
    const projectsPage = renderProjectsView("/projects/new");

    expect(projectsPage).toContainElement(
      screen.getByText("CREATE PROJECT FORM")
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Fei");
  });
});
