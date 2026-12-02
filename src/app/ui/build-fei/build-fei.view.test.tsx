import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BuildFeiView } from "./build-fei.view";

const HEADING_TEXT = "Build Fei";
const ARTWORK_SRC = "/images/fei-wizard.png";

const expectClasses = (element: Element, classes: string[]) => {
  classes.forEach((className) =>
    expect(element.classList).toContain(className)
  );
};

describe("BuildFeiView", () => {
  it("shows only the Build Fei heading over the wizard artwork", () => {
    const { container } = render(<BuildFeiView />);
    const root = container.firstElementChild as HTMLElement;
    const heading = screen.getByRole("heading", {
      level: 1,
      name: HEADING_TEXT,
    });
    const artwork = root.querySelector("img") as HTMLImageElement;

    expect(Array.from(root.children, (child) => child.tagName)).toEqual([
      "IMG",
      "H1",
    ]);
    expect(heading.textContent).toBe(HEADING_TEXT);
    expect(artwork.getAttribute("src")).toBe(ARTWORK_SRC);
    // The heading is the later sibling, so it paints on top of the artwork.
    expect(
      artwork.compareDocumentPosition(heading) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it("describes the artwork in its alt text", () => {
    render(<BuildFeiView />);

    expect(screen.getByRole("img").getAttribute("alt")).toMatch(/robot/i);
  });

  // jsdom has no layout engine, so the classes that place the two layers are
  // the closest a unit test gets to "the title sits on the artwork".
  it("layers the title over the artwork, which fills the page", () => {
    const { container } = render(<BuildFeiView />);
    const root = container.firstElementChild as HTMLElement;
    const heading = screen.getByRole("heading", { level: 1 });
    const artwork = root.querySelector("img") as HTMLImageElement;

    // The artwork is the page ground: pinned to the frame, its height filling it.
    expectClasses(root, ["relative", "h-full"]);
    expectClasses(artwork, [
      "absolute",
      "inset-0",
      "m-auto",
      "h-full",
      "max-w-none",
    ]);
    // The title is a layer of its own, centred on the artwork.
    expectClasses(heading, [
      "absolute",
      "left-1/2",
      "-translate-x-1/2",
      "-translate-y-1/2",
      "top-[70%]",
    ]);
  });

  it("keeps the title readable on top of the artwork", () => {
    render(<BuildFeiView />);

    expectClasses(screen.getByRole("heading", { level: 1 }), [
      "bg-elevation-surface-overlay",
      "shadow-md",
    ]);
  });

  it("serves the artwork from the app's public folder", () => {
    const { container } = render(<BuildFeiView />);
    const src = container.querySelector("img")?.getAttribute("src") as string;

    expect(fs.statSync(path.join(process.cwd(), "public", src)).isFile()).toBe(
      true
    );
  });
});
