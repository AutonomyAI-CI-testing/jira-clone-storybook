import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";

import { TestCard } from "./TestCard";
import * as stories from "./TestCard.stories";

const ICON_DIR = "/images/test-card";
const PUBLIC_DIR = resolve(process.cwd(), "public");

const ICONS = [
  { src: `${ICON_DIR}/gear.png`, alt: "Settings" },
  { src: `${ICON_DIR}/chevron-collapsed.png`, alt: "Collapse" },
  { src: `${ICON_DIR}/chevron-section.png`, alt: "Collapse" },
  { src: `${ICON_DIR}/info-token.png`, alt: "More information" },
  { src: `${ICON_DIR}/info-url.png`, alt: "More information" },
];

describe("TestCard", () => {
  it("renders the Figma panel's title, sections and action buttons", () => {
    render(<TestCard />);

    expect(document.getElementById("testElem")).toBeInTheDocument();
    expect(screen.getByText("UI magician Agent")).toBeInTheDocument();
    expect(
      screen.getByText("From entire frame to a singl...")
    ).toBeInTheDocument();
    expect(screen.getByText("Add New Design")).toBeInTheDocument();
    expect(screen.getByText("Recent Breakdowns")).toBeInTheDocument();

    const awesome = screen.getByRole("button", { name: "Awesome" });
    const prepare = screen.getByRole("button", { name: "Prepare" });
    expect(awesome).toBeInTheDocument();
    expect(prepare).toBeInTheDocument();
    expect(awesome).toHaveClass("bg-background-warning-bold");
    expect(prepare).toHaveClass("bg-background-warning-bold");
  });

  it("renders the two fields with the frame's labels, placeholders and icons", () => {
    render(<TestCard />);

    const token = screen.getByLabelText("Personal Access Token");
    expect(token).toHaveAttribute("placeholder", "figd_xxxxxxxxxxxxxxxxxx");

    const url = screen.getByLabelText("Design URL");
    expect(url).toHaveAttribute("placeholder", "https://www.figma.com/file/:");

    expect(screen.getByText("Personal Access Token")).toBeInTheDocument();
    expect(screen.getByText("Design URL")).toBeInTheDocument();
  });

  it("leaves the fields read-only so the static panel accepts no input", async () => {
    const user = userEvent.setup();
    render(<TestCard />);

    const token = screen.getByLabelText("Personal Access Token");
    const url = screen.getByLabelText("Design URL");
    expect(token).toHaveAttribute("readonly");
    expect(url).toHaveAttribute("readonly");

    await user.type(token, "figd_secret");
    await user.type(url, "https://www.figma.com/file/abc");

    expect(token).toHaveValue("");
    expect(url).toHaveValue("");
  });

  it("points every icon at the frame's exported asset and describes it", () => {
    render(<TestCard />);

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(ICONS.length);
    expect(
      images.map((image) => ({
        src: image.getAttribute("src"),
        alt: image.getAttribute("alt"),
      }))
    ).toEqual(ICONS);

    for (const icon of ICONS) {
      const file = resolve(PUBLIC_DIR, icon.src.slice(1));
      expect(existsSync(file), `${icon.src} is missing from public/`).toBe(
        true
      );
      expect(statSync(file).size).toBeGreaterThan(0);
    }
  });

  it("registers the story under the components section in the dark theme", () => {
    expect(stories.default.title).toBe("Components/TestCard");
    expect(stories.default.component).toBe(TestCard);
    expect(stories.Default.globals).toEqual({ theme: "dark" });
  });
});
