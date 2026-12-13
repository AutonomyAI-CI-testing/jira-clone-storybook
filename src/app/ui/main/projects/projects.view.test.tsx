import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ProjectsView } from "./projects.view";

const renderProjectsView = () => {
  const Stub = createRoutesStub([{ path: "/", Component: ProjectsView }]);
  return render(<Stub />);
};

describe("ProjectsView", () => {
  it("shows only the Fei wordmark, centered in green on a full-bleed black canvas", () => {
    renderProjectsView();

    const wordmark = screen.getByRole("heading", { level: 1 });
    expect(wordmark.textContent).toBe("Fei");

    const canvas = wordmark.parentElement as HTMLElement;
    // The canvas owns the whole viewport and centers its content.
    expect(canvas.classList.contains("bg-black")).toBe(true);
    expect(canvas.classList.contains("flex")).toBe(true);
    expect(canvas.classList.contains("h-full")).toBe(true);
    expect(canvas.classList.contains("w-full")).toBe(true);
    expect(canvas.classList.contains("items-center")).toBe(true);
    expect(canvas.classList.contains("justify-center")).toBe(true);
    // The repo's green, in a large size.
    expect(wordmark.classList.contains("text-[var(--Green600)]")).toBe(true);
    expect(wordmark.classList.contains("text-5xl")).toBe(true);
    // Nothing else is on the screen.
    expect(document.body.textContent).toBe("Fei");
  });

  it("keeps its outlet, so a child screen renders over the black canvas", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: ProjectsView,
        children: [
          { path: "new", Component: () => <p>Create project panel</p> },
        ],
      },
    ]);
    render(<Stub initialEntries={["/new"]} />);

    const canvas = screen.getByRole("heading", { level: 1 })
      .parentElement as HTMLElement;
    const panel = screen.getByText("Create project panel");

    expect(canvas.contains(panel)).toBe(true);
    expect(canvas.classList.contains("bg-black")).toBe(true);
  });
});
