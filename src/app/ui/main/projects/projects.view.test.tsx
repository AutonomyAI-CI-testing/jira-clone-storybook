import type { ReactElement } from "react";
import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import ProjectsRoute from "@app/routes/__main/projects";

const SPLASH_TEXT = "Fei";

const renderProjectsRoute = (path: string, child?: ReactElement) => {
  const Stub = createRoutesStub([
    {
      path: "/projects",
      Component: ProjectsRoute,
      children: child ? [{ path: "new", Component: () => child }] : [],
    },
  ]);

  return render(<Stub initialEntries={[path]} />);
};

describe("projects page splash", () => {
  test("shows only the Fei word centred on a black page", () => {
    renderProjectsRoute("/projects");

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe(SPLASH_TEXT);

    const splash = heading.parentElement;
    expect(splash).not.toBeNull();
    expect(splash?.classList.contains("bg-black")).toBe(true);
    expect(splash?.classList.contains("fixed")).toBe(true);
    expect(splash?.classList.contains("inset-0")).toBe(true);
    expect(splash?.classList.contains("z-50")).toBe(true);
    expect(splash?.classList.contains("grid")).toBe(true);
    expect(splash?.classList.contains("place-items-center")).toBe(true);

    // No decorations and nothing else on the page: the heading is the only
    // element, and it is the only text.
    expect(splash?.children).toHaveLength(1);
    expect(splash?.firstElementChild).toBe(heading);
    expect(document.body.textContent?.trim()).toBe(SPLASH_TEXT);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  test("shows the Fei word in large green type", () => {
    renderProjectsRoute("/projects");

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.classList.contains("text-7xl")).toBe(true);
    expect(heading.classList.contains("text-icon-accent-green")).toBe(true);
    expect(heading.classList.contains("font-primary-black")).toBe(true);
  });

  test("keeps rendering the nested project route under the Fei splash", () => {
    renderProjectsRoute("/projects/new", <p>Create project form</p>);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      SPLASH_TEXT
    );
    expect(screen.getByText("Create project form")).toBeTruthy();
  });
});
