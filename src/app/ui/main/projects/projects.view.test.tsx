import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ProjectsView } from "./projects.view";

describe("ProjectsView", () => {
  test("shows only the word Fei, centred on a solid black page", () => {
    const { container } = render(<ProjectsView />);

    const page = container.firstElementChild as HTMLElement;

    // Black background, filling the page.
    expect(page.className).toContain("bg-black");
    expect(page.className).toContain("fixed");
    expect(page.className).toContain("inset-0");

    // Centred.
    expect(page.className).toContain("items-center");
    expect(page.className).toContain("justify-center");

    // Nothing but the word: no projects heading, no project cards, no
    // "Add Project" action and no create project panel.
    expect(page.textContent).toBe("Fei");
    expect(page.children).toHaveLength(1);
    expect(screen.queryByText("PROJECTS")).toBeNull();
    expect(screen.queryByText("Add Project")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });

  test("shows the word Fei as a large green heading", () => {
    render(<ProjectsView />);

    const heading = screen.getByRole("heading", { level: 1 });

    expect(heading.textContent).toBe("Fei");
    expect(heading.className).toContain("text-8xl");
    expect(heading.className).toContain("text-font-success");
  });
});
