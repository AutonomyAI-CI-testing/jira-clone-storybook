import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectsView } from "./projects.view";

const classesOf = (element: Element | null): string[] => {
  if (!element) throw new Error("Element not found");
  return element.className.split(/\s+/).filter(Boolean);
};

describe("ProjectsView", () => {
  afterEach(cleanup);

  it("shows only a large green Fei title centred on a full-page black background", () => {
    const { container } = render(<ProjectsView />);

    const page = container.firstElementChild;
    expect(classesOf(page)).toEqual(
      expect.arrayContaining([
        "flex",
        "h-screen",
        "w-full",
        "items-center",
        "justify-center",
        "bg-black",
      ])
    );

    const title = screen.getByRole("heading", { level: 1 });
    expect(title.textContent).toBe("Fei");
    expect(classesOf(title)).toEqual(
      expect.arrayContaining([
        "font-primary-black",
        "text-7xl",
        "text-icon-accent-green",
      ])
    );

    // No extra text, no decorations, no variations: the page is just the title.
    expect(container.textContent).toBe("Fei");
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });
});
