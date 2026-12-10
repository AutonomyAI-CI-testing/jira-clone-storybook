import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import "@testing-library/jest-dom/vitest";

import { TestCard } from "./TestCard";

const isBefore = (first: Element, second: Element): boolean =>
  Boolean(
    first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING
  );

describe("TestCard", () => {
  it("renders the frame as a 254px wide dark panel rooted at #testElem", () => {
    const { container } = render(<TestCard />);

    const panel = container.querySelector("#testElem");

    expect(panel).toBeInTheDocument();
    expect(panel?.tagName).toBe("DIV");
    expect(container.firstElementChild).toBe(panel);
    expect(panel).toHaveClass(
      "w-[254px]",
      "flex-col",
      "bg-[#1C1D17]",
      "font-primary-bold",
      "text-[#b5b5b5]"
    );
  });

  it("labels each field and pairs it with its own editable input", async () => {
    const user = userEvent.setup();

    render(<TestCard />);

    const tokenInput = screen.getByLabelText("Personal Access Token");
    const urlInput = screen.getByLabelText("Design URL");

    expect(screen.getAllByRole("textbox")).toHaveLength(2);
    expect(tokenInput).toHaveAttribute("id", "figma-personal-access-token");
    expect(tokenInput).toHaveAttribute("type", "text");
    expect(tokenInput).toHaveAttribute(
      "placeholder",
      "figd_xxxxxxxxxxxxxxxxxx"
    );
    expect(urlInput).toHaveAttribute("id", "figma-design-url");
    expect(urlInput).toHaveAttribute("type", "text");
    expect(urlInput).toHaveAttribute(
      "placeholder",
      "https://www.figma.com/file/:"
    );

    await user.type(tokenInput, "figd_abc123");

    expect(tokenInput).toHaveValue("figd_abc123");
    expect(urlInput).toHaveValue("");
  });

  it("gives each field its own border and height on top of the shared input styling", () => {
    render(<TestCard />);

    const tokenInput = screen.getByLabelText("Personal Access Token");
    const urlInput = screen.getByLabelText("Design URL");

    expect(tokenInput).toHaveClass(
      "w-full",
      "bg-[#272822]",
      "h-9",
      "border",
      "border-[#a5adad]"
    );
    expect(tokenInput).not.toHaveClass("border-2");
    expect(urlInput).toHaveClass(
      "w-full",
      "bg-[#272822]",
      "h-[37px]",
      "border-2",
      "border-[#929291]"
    );
    expect(urlInput).not.toHaveClass("h-9");
  });

  it("renders the Awesome/Prepare pair as non-submitting buttons", () => {
    render(<TestCard />);

    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Awesome" })).toHaveAttribute(
      "type",
      "button"
    );
    expect(screen.getByRole("button", { name: "Prepare" })).toHaveAttribute(
      "type",
      "button"
    );
  });

  it("stacks the frame's title, collapsed row, sections, fields and buttons in order", () => {
    render(<TestCard />);

    const title = screen.getByRole("heading", {
      level: 2,
      name: "UI magician Agent",
    });
    const collapsedRow = screen.getByText("From entire frame to a singl...");
    const addNewDesign = screen.getByRole("heading", {
      level: 3,
      name: "Add New Design",
    });
    const tokenInput = screen.getByLabelText("Personal Access Token");
    const urlInput = screen.getByLabelText("Design URL");
    const prepare = screen.getByRole("button", { name: "Prepare" });
    const recentBreakdowns = screen.getByRole("heading", {
      level: 3,
      name: "Recent Breakdowns",
    });

    expect(screen.getAllByRole("heading")).toHaveLength(3);
    expect(
      isBefore(title, collapsedRow) &&
        isBefore(collapsedRow, addNewDesign) &&
        isBefore(addNewDesign, tokenInput) &&
        isBefore(tokenInput, urlInput) &&
        isBefore(urlInput, prepare) &&
        isBefore(prepare, recentBreakdowns)
    ).toBe(true);
  });

  it("keeps the decorative top strip and every glyph out of the accessibility tree", () => {
    const { container } = render(<TestCard />);

    const glyphs = container.querySelectorAll("svg");

    expect(glyphs).toHaveLength(5);
    glyphs.forEach((glyph) => {
      expect(glyph).toHaveAttribute("aria-hidden", "true");
    });

    const topStrip = container.querySelector("#testElem")?.firstElementChild;

    expect(topStrip).toHaveAttribute("aria-hidden", "true");
    expect(topStrip).toHaveClass("h-[9px]");
  });
});
