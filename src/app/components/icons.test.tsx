import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CommentIcon } from "./icons";

const glyphOf = (container: HTMLElement): SVGElement =>
  container.querySelector("svg") as SVGElement;

describe("CommentIcon", () => {
  it("draws the glyph at the shared 13px size, with no class of its own", () => {
    const { container } = render(<CommentIcon />);
    const glyph = glyphOf(container);

    expect(glyph.getAttribute("width")).toBe("13");
    expect(glyph.getAttribute("height")).toBe("13");
    expect(glyph.getAttribute("class")).toBeNull();
  });

  it("forwards the caller's size and class to the glyph", () => {
    const { container } = render(
      <CommentIcon size={20} className="opacity-75" />
    );
    const glyph = glyphOf(container);

    expect(glyph.getAttribute("width")).toBe("20");
    expect(glyph.getAttribute("height")).toBe("20");
    expect(glyph.getAttribute("class")).toBe("opacity-75");
  });
});
