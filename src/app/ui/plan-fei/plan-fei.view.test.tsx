import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PlanFeiView } from "./plan-fei.view";

const WIZARD_ART_SRC = "/images/wizard-robot.png";
const WIZARD_ART_ALT = "A robot in a starry wizard hat holding a wand";

describe("PlanFeiView", () => {
  it("fills the page with the wizard artwork and shows nothing else", () => {
    const { container } = render(<PlanFeiView />);

    const artwork = screen.getByRole("img");
    expect(artwork.getAttribute("src")).toBe(WIZARD_ART_SRC);
    expect(artwork.getAttribute("alt")).toBe(WIZARD_ART_ALT);

    // The artwork is the ground of the page: it fills the viewport, absolutely
    // placed so the title can be layered on top of it.
    const ground = artwork.parentElement as HTMLElement;
    expect(ground.className).toContain("relative");
    expect(ground.className).toContain("h-full");
    expect(ground.className).toContain("overflow-hidden");
    expect(artwork.className).toContain("absolute");
    expect(artwork.className).toContain("inset-0");
    expect(artwork.className).toContain("h-full");
    expect(artwork.className).toContain("w-auto");
    expect(artwork.className).toContain("max-w-none");

    // Nothing else on the page: no header, no sidebar, no controls.
    expect(container.textContent).toBe("Plan fei");
    expect(
      container.querySelectorAll("a, button, nav, header, input, form")
    ).toHaveLength(0);
  });

  it("layers the title over the artwork on a theme surface plate", () => {
    const { container } = render(<PlanFeiView />);

    const title = screen.getByRole("heading", { level: 1 });
    expect(title.textContent).toBe("Plan fei");

    // The plate is what keeps the words legible over the artwork in every theme.
    expect(title.className).toContain("absolute");
    expect(title.className).toContain("bg-elevation-surface-overlay");
    expect(title.className).toContain("shadow-md");
    expect(title.className).toContain("text-font");

    // Painted over the ground, not beside it.
    const ground = container.firstElementChild as HTMLElement;
    expect(ground.children).toHaveLength(2);
    expect(ground.lastElementChild).toBe(title);
  });
});
