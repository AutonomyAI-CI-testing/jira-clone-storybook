import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsView } from "./projects.view";

describe("ProjectsView", () => {
  it("shows only the name Fei on a black, centred page", () => {
    const { container } = render(<ProjectsView />);

    const page = container.firstElementChild as HTMLElement;
    expect(page.className).toContain("bg-black");
    expect(page.className).toContain("h-full");
    expect(page.className).toContain("flex-grow");
    expect(page.className).toContain("flex");
    expect(page.className).toContain("items-center");
    expect(page.className).toContain("justify-center");

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Fei");
    expect(heading.className).toContain("font-primary-black");
    expect(heading.className).toContain("text-7xl");
    expect(heading.className).toContain("text-[color:var(--Green400)]");
  });

  it("renders no projects list, no project card and no Add Project control", () => {
    const { container } = render(<ProjectsView />);

    expect(container.textContent).toBe("Fei");
    expect(screen.queryByText("PROJECTS")).toBeNull();
    expect(screen.queryByText("Add Project")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
