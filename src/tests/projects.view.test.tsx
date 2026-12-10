import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsView } from "@app/ui/main/projects/projects.view";

// The page is a solid black, full height surface: `bg-black` from the tailwind
// config, centred both ways.
const PAGE_CLASSES = "flex h-full w-full items-center justify-center bg-black";
// `text-font-success` is the design system's green (--color-font-success)
// and `text-5xl` the large size, in the project's own display face.
const HEADLINE_CLASSES = "font-primary-black text-5xl text-font-success";

describe("ProjectsView Fei splash", () => {
  it("fills the page with a black background", () => {
    const { container } = render(<ProjectsView />);

    const page = container.firstElementChild;

    expect(page).not.toBeNull();
    expect(page?.className).toBe(PAGE_CLASSES);
  });

  it("shows the large green Fei headline and nothing else", () => {
    const { container } = render(<ProjectsView />);

    const headlines = screen.getAllByRole("heading");

    expect(headlines).toHaveLength(1);
    expect(headlines[0].tagName).toBe("H1");
    expect(headlines[0].textContent).toBe("Fei");
    expect(headlines[0].className).toBe(HEADLINE_CLASSES);
    // No extra text, no projects list and no "Add Project" control.
    expect(container.textContent).toBe("Fei");
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
