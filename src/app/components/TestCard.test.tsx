import { existsSync } from "node:fs";
import path from "node:path";

import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TestCard } from "./TestCard";

const ICON_SRCS = [
  "/images/test-card/gear.png",
  "/images/test-card/chevron-collapsed.png",
  "/images/test-card/chevron-section.png",
  "/images/test-card/info-token.png",
  "/images/test-card/info-url.png",
];

const panelOf = (container: HTMLElement): HTMLElement => {
  const panel = container.querySelector<HTMLElement>("#testElem");
  if (panel === null) {
    throw new Error("TestCard did not render its #testElem panel");
  }
  return panel;
};

describe("TestCard", () => {
  it("lays the frame's rows out in order inside the design's panel", () => {
    const { container } = render(<TestCard />);

    expect(panelOf(container)).toHaveClass(
      "w-[254px]",
      "p-5",
      "font-primary",
      "bg-[#000000]"
    );

    const summary = screen.getByText("From entire frame to a single component");
    expect(summary).toHaveClass("truncate");

    const rows = [
      screen.getByRole("heading", { level: 2, name: "UI magician Agent" }),
      summary,
      screen.getByRole("heading", { level: 3, name: "Add New Design" }),
      screen.getByText("Personal Access Token"),
      screen.getByText("Design URL"),
      screen.getByRole("button", { name: "Awesome" }),
      screen.getByRole("button", { name: "Prepare" }),
      screen.getByRole("heading", { level: 3, name: "Recent Breakdowns" }),
    ];

    rows.slice(1).forEach((row, index) => {
      expect(
        rows[index].compareDocumentPosition(row) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    });
  });

  it("labels each field to its input and keeps the design's placeholders", () => {
    render(<TestCard />);

    const token = screen.getByLabelText("Personal Access Token");
    expect(token).toHaveAttribute("id", "test-card-token");
    expect(token).toHaveAttribute("name", "token");
    expect(token).toHaveAttribute("type", "text");
    expect(token).toHaveAttribute("placeholder", "figd_xxxxxxxxxxxxxxxxxx");
    expect(token).toHaveClass("border-[#a5adad]", "bg-[#272822]");

    const url = screen.getByLabelText("Design URL");
    expect(url).toHaveAttribute("id", "test-card-url");
    expect(url).toHaveAttribute("name", "url");
    expect(url).toHaveAttribute("placeholder", "https://www.figma.com/file/:");
    expect(url).toHaveClass("border-2", "border-[#929291]", "bg-[#272822]");
  });

  it("renders both design buttons as non-submitting buttons", () => {
    render(<TestCard />);

    for (const name of ["Awesome", "Prepare"]) {
      const button = screen.getByRole("button", { name });
      expect(button).toHaveAttribute("type", "button");
      expect(button).toHaveClass(
        "bg-[#843a17]",
        "h-[37px]",
        "w-[85px]",
        "rounded"
      );
    }
  });

  it("renders the five exported icons with their accessible names", () => {
    const { container } = render(<TestCard />);
    const images = Array.from(container.querySelectorAll("img"));

    expect(images.map((image) => image.getAttribute("src"))).toEqual(ICON_SRCS);
    for (const src of ICON_SRCS) {
      expect(existsSync(path.join(process.cwd(), "public", src))).toBe(true);
    }

    expect(screen.getByAltText("Settings")).toBeInTheDocument();
    expect(
      screen.getByAltText("About the personal access token")
    ).toHaveAttribute("title", "About the personal access token");
    expect(screen.getByAltText("About the design URL")).toHaveAttribute(
      "title",
      "About the design URL"
    );

    const decorative = images.filter(
      (image) => image.getAttribute("alt") === ""
    );
    expect(decorative).toHaveLength(2);
    for (const image of decorative) {
      expect(image).toHaveAttribute("aria-hidden", "true");
    }
  });
});
