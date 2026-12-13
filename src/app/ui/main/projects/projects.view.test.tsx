import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsView } from "./projects.view";

const classesOf = (element: Element): string[] =>
  element.className.split(/\s+/).filter(Boolean);

describe("ProjectsView", () => {
  it("shows only the word Fei, large and green, centred on a black page", () => {
    const { container } = render(<ProjectsView />);

    const page = container.firstElementChild as HTMLElement;
    expect(classesOf(page)).toEqual(
      expect.arrayContaining([
        "h-full",
        "w-full",
        "flex",
        "items-center",
        "justify-center",
        "bg-black",
      ])
    );

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Fei");
    expect(classesOf(heading)).toEqual(
      expect.arrayContaining([
        "font-primary-black",
        "text-8xl",
        "leading-none",
        // The palette green the splash asks for (--Green600).
        "text-[var(--Green600)]",
      ])
    );

    // "No extra text, no decorations": the page holds the word and nothing else.
    expect(page.textContent).toBe("Fei");
    expect(page.querySelectorAll("img, svg, button, a")).toHaveLength(0);
  });

  it("no longer renders the projects list, its cards or the Add Project button", () => {
    const { container } = render(<ProjectsView />);

    const page = container.firstElementChild as HTMLElement;
    // The splash has a single child: the heading. No cards, no button, no list.
    expect(page.children).toHaveLength(1);

    const splash = within(page);
    expect(splash.queryByText("PROJECTS")).toBeNull();
    expect(splash.queryByText("Add Project")).toBeNull();
    expect(splash.queryByRole("link", { name: /add project/i })).toBeNull();
    expect(splash.queryByRole("link")).toBeNull();
  });
});
