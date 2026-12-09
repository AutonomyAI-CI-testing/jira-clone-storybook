import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { createRoutesStub } from "react-router";
import { ProjectsView } from "./projects.view";

// The view renders a router outlet for its nested routes, so it is rendered
// through the router as the app renders it.
const renderProjects = () => {
  const Stub = createRoutesStub([{ path: "/", Component: ProjectsView }]);

  return render(<Stub initialEntries={["/"]} />);
};

describe("ProjectsView", () => {
  it("shows only Fei, centered, in large green text on a black page", () => {
    renderProjects();

    const heading = screen.getByRole("heading", { level: 1 });
    const page = heading.parentElement as HTMLElement;

    // "Show only Fei": a single heading carrying exactly that text, and
    // nothing else rendered around it.
    expect(page.textContent).toBe("Fei");
    expect(page.children).toHaveLength(1);
    expect(heading).toHaveTextContent(/^Fei$/);
    expect(page.querySelector("img, svg, a, button")).toBeNull();

    // Black page, with the heading centered in it.
    expect(page).toHaveClass(
      "bg-black",
      "flex-1",
      "items-center",
      "justify-center"
    );

    // Large green font.
    expect(heading).toHaveClass("text-8xl", "text-font-success");
  });
});
