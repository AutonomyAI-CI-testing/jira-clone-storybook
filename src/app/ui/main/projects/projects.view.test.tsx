import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { createRoutesStub } from "react-router";
import { ProjectsView } from "./projects.view";

// The page is styled with Tailwind utility classes and no stylesheet is loaded
// in jsdom, so the values the screen fixes (a black page that fills the
// viewport, a centred and large green "Fei" in the display face) are asserted on
// the classes of the rendered elements.
describe("ProjectsView on /projects", () => {
  it("shows Fei as the only thing on the page", () => {
    const Stub = createRoutesStub([{ path: "/", Component: ProjectsView }]);
    render(<Stub />);

    const heading = screen.getByRole("heading", { level: 1 });
    const page = heading.parentElement as HTMLElement;

    expect(heading).toHaveTextContent("Fei");
    expect(page.textContent).toBe("Fei");
  });

  it("shows no projects list and no Add Project button", () => {
    const Stub = createRoutesStub([{ path: "/", Component: ProjectsView }]);
    render(<Stub />);

    expect(screen.queryByText("PROJECTS")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /add project/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /add project/i })
    ).not.toBeInTheDocument();
  });

  it("paints the page black, centred, with a large green Fei", () => {
    const Stub = createRoutesStub([{ path: "/", Component: ProjectsView }]);
    render(<Stub />);

    const heading = screen.getByRole("heading", { level: 1 });
    const page = heading.parentElement as HTMLElement;

    expect(page).toHaveClass(
      "bg-black",
      "h-full",
      "w-full",
      "items-center",
      "justify-center"
    );
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-9xl",
      "text-[color:var(--Green600)]"
    );
  });

  it("still renders the child route inside the page", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: ProjectsView,
        children: [
          {
            index: true,
            Component: () => <p>New project form</p>,
          },
        ],
      },
    ]);
    render(<Stub />);

    expect(screen.getByText("New project form")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Fei");
  });
});
