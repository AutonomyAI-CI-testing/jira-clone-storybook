import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ProjectsView } from "./projects.view";

const SCREEN_CLASSES =
  "flex min-h-screen w-full flex-col items-center justify-center bg-black";
const TITLE_CLASSES = "font-primary-black text-8xl text-[var(--Green600)]";

describe("ProjectsView", () => {
  it("shows the word Fei, large and green, centered on a black screen and nothing else", () => {
    const { container } = render(<ProjectsView />);

    const title = screen.getByRole("heading", { level: 1 });
    expect(title.textContent).toBe("Fei");
    expect(title.className).toBe(TITLE_CLASSES);

    const screenElement = title.parentElement as HTMLElement;
    expect(screenElement.className).toBe(SCREEN_CLASSES);

    // "No extra text, no decorations": the whole screen is just the word.
    expect(container.textContent).toBe("Fei");
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("still renders the nested project routes inside the screen", () => {
    const Stub = createRoutesStub([
      {
        path: "/projects",
        Component: ProjectsView,
        children: [{ path: "new", Component: () => <p>New project form</p> }],
      },
    ]);

    render(<Stub initialEntries={["/projects/new"]} />);

    expect(screen.getByText("New project form")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
  });
});
