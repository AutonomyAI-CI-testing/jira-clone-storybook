import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { ProjectsView } from "./projects.view";

/**
 * The /projects page is a stand-alone splash: a black page holding nothing but
 * the word "Fei", centred and set in large green type.
 *
 * jsdom loads no stylesheet, so the Tailwind classes are asserted on the
 * rendered elements rather than through getComputedStyle.
 */
const renderView = (): void => {
  const Stub = createRoutesStub([{ path: "/", Component: ProjectsView }]);

  render(<Stub />);
};

test("renders a black page holding only the word Fei, centred in large green type", () => {
  renderView();

  const page = screen.getByRole("main");
  expect(page.className.split(" ")).toEqual(
    expect.arrayContaining([
      "bg-black",
      "flex",
      "flex-1",
      "w-full",
      "items-center",
      "justify-center",
    ])
  );

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent).toBe("Fei");
  expect(heading.className.split(" ")).toEqual(
    expect.arrayContaining([
      "font-primary-black",
      "text-8xl",
      "text-[var(--Green700)]",
    ])
  );

  // No extra text, no decorations: the page carries the one heading and
  // nothing a person could read or click.
  expect(document.body.textContent).toBe("Fei");
  expect(screen.getAllByRole("heading")).toHaveLength(1);
  expect(screen.queryAllByRole("link")).toHaveLength(0);
  expect(screen.queryAllByRole("button")).toHaveLength(0);
  expect(document.querySelectorAll("img")).toHaveLength(0);
});
