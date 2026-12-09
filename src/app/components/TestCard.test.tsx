import { composeStories } from "@storybook/react-vite";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import "@testing-library/jest-dom/vitest";

import { TestCard } from "./TestCard";
import * as TestCardStories from "./TestCard.stories";

const { Default } = composeStories(TestCardStories);

const PANEL_TOKENS = [
  "flex",
  "h-[508px]",
  "w-[254px]",
  "flex-col",
  "rounded-md",
  "bg-elevation-surface-overlay",
  "p-5",
  "font-primary",
  "text-font",
];

const LABEL_TOKENS = ["font-primary-bold", "text-xs", "text-font-subtle"];

const INPUT_TOKENS = [
  "h-9",
  "rounded",
  "border",
  "border-border-bold",
  "bg-background-input",
  "px-2",
  "text-xs",
  "text-font",
  "placeholder:text-font-subtlest",
];

const ACTION_TOKENS = ["h-9", "w-[85px]", "text-xs"];

/** `Button color="warning" variant="contained"` — the design's rust action. */
const WARNING_TOKENS = ["bg-background-warning-bold", "text-font-inverse"];

const FIELDS = [
  {
    label: "Personal Access Token",
    id: "test-card-token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
  },
  {
    label: "Design URL",
    id: "test-card-design-url",
    placeholder: "https://www.figma.com/file/:",
  },
];

const renderCard = () => {
  const { container } = render(<TestCard />);
  const card = container.firstElementChild as HTMLElement;

  return { container, card };
};

describe("TestCard", () => {
  it("renders the design's panel as the single root element carrying the frame tokens", () => {
    const { container, card } = renderCard();

    expect(container.childElementCount).toBe(1);
    expect(card.tagName).toBe("DIV");
    expect(card).toHaveAttribute("id", "testElem");
    expect(card).toHaveClass(...PANEL_TOKENS);
  });

  it("renders the design's headings and the collapsed summary row", () => {
    const { card } = renderCard();

    expect(
      screen.getByRole("heading", { level: 2, name: "UI magician Agent" })
    ).toHaveClass("font-primary-bold", "text-sm");
    expect(
      screen.getByRole("heading", { level: 3, name: "Add New Design" })
    ).toHaveClass("font-primary-bold", "text-sm");
    expect(
      screen.getByRole("heading", { level: 3, name: "Recent Breakdowns" })
    ).toHaveClass("mt-12", "font-primary-bold", "text-sm");

    expect(screen.getByText("From entire frame to a singl...")).toHaveClass(
      "truncate",
      "text-xs",
      "text-font-subtle"
    );

    expect(
      [...card.querySelectorAll("h2, h3")].map((h) => h.textContent)
    ).toEqual(["UI magician Agent", "Add New Design", "Recent Breakdowns"]);
  });

  it("renders the small glyphs as decorative icons instead of accessible content", () => {
    const { card } = renderCard();

    const glyphs = [...card.querySelectorAll("svg")];

    expect(glyphs).toHaveLength(5);
    glyphs.forEach((glyph) => {
      expect(glyph).toHaveAttribute("aria-hidden", "true");
      // Ionicons — the `react-icons/io5` set the repo already uses.
      expect(glyph).toHaveAttribute("viewBox", "0 0 512 512");
    });
  });

  it("renders both design fields as read-only inputs wired to their labels", async () => {
    render(<TestCard />);

    for (const field of FIELDS) {
      const input = screen.getByLabelText(field.label) as HTMLInputElement;

      expect(input.tagName).toBe("INPUT");
      expect(input).toHaveAttribute("id", field.id);
      expect(input).toHaveAttribute("placeholder", field.placeholder);
      expect(input).toHaveClass(...INPUT_TOKENS);
      expect(input.readOnly).toBe(true);

      expect(screen.getByText(field.label)).toHaveClass(...LABEL_TOKENS);

      const infoGlyph = input.parentElement?.querySelector("svg") as SVGElement;
      expect(infoGlyph).not.toBeNull();
      expect(infoGlyph).toHaveAttribute("aria-hidden", "true");
      expect(infoGlyph).toHaveClass("h-[15px]", "w-[15px]", "text-font-subtle");

      await userEvent.type(input, "typed by mistake");

      expect(input).toHaveValue("");
    }
  });

  it("renders the two design actions as inert warning buttons", async () => {
    const { card } = renderCard();
    const before = card.innerHTML;

    for (const name of ["Awesome", "Prepare"]) {
      const action = screen.getByRole("button", { name });

      expect(action.tagName).toBe("BUTTON");
      expect(action).toHaveClass(...ACTION_TOKENS, ...WARNING_TOKENS);

      await userEvent.click(action);
    }

    // Nothing on the card is wired to a form, a link or a handler.
    expect(card.querySelector("form")).toBeNull();
    expect(card.querySelector("a")).toBeNull();
    expect(card.innerHTML).toBe(before);
  });
});

describe("TestCard story", () => {
  it("renders the card under the dark theme for the Storybook smoke test", () => {
    const { container } = render(<Default />);

    expect(container.querySelector(".dark #testElem")).not.toBeNull();
  });
});
