import { createElement, type ComponentType } from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TestCard } from "./TestCard";
import * as stories from "./TestCard.stories";

afterEach(cleanup);

const renderCard = () => render(<TestCard />);

const root = (container: HTMLElement): HTMLElement => {
  const element = container.firstElementChild;
  if (element === null) {
    throw new Error("TestCard rendered no root element");
  }
  return element as HTMLElement;
};

describe("TestCard", () => {
  it("renders the card frame rows, fields and headings", () => {
    const { container } = renderCard();

    expect(container.querySelector("#testElem")).toBeTruthy();
    expect(screen.getByText("UI magician Agent")).toBeTruthy();
    expect(screen.getByText("From entire frame to a singl...")).toBeTruthy();
    expect(screen.getByText("Add New Design")).toBeTruthy();
    expect(screen.getByText("Personal Access Token")).toBeTruthy();
    expect(screen.getByText("figd_xxxxxxxxxxxxxxxxxx")).toBeTruthy();
    expect(screen.getByText("Design URL")).toBeTruthy();
    expect(screen.getByText("https://www.figma.com/file/:")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Awesome" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Prepare" })).toBeTruthy();
    expect(screen.getByText("Recent Breakdowns")).toBeTruthy();
  });

  it("renders the card layout and design token classes", () => {
    const { container } = renderCard();

    const card = root(container);
    expect(card.className).toContain("w-[254px]");
    expect(card.className).toContain("bg-[var(--DarkNeutral-100)]");
    expect(card.className).toContain("p-5");
    expect(card.className).toContain("text-xs");
    expect(card.className).toContain("text-[var(--Neutral400)]");

    const title = screen.getByText("UI magician Agent");
    expect(title.className).toContain("font-primary-bold");
    expect(title.className).toContain("text-sm");
    expect(title.parentElement?.className).toContain("flex");
    expect(title.parentElement?.className).toContain("justify-between");

    const collapsed = screen.getByText("From entire frame to a singl...");
    expect(collapsed.className).toContain("truncate");
    expect(collapsed.parentElement?.className).toContain("mt-4");
    expect(collapsed.parentElement?.className).toContain(
      "text-[var(--Neutral500)]"
    );

    const section = screen.getByText("Add New Design");
    expect(section.className).toContain("font-primary-bold");
    expect(section.parentElement?.className).toContain("mt-20");

    const actions = screen.getByRole("button", { name: "Awesome" })
      .parentElement as HTMLElement;
    expect(actions.className).toContain("mt-6");
    expect(actions.className).toContain("gap-4");

    const recent = screen.getByText("Recent Breakdowns");
    expect(recent.className).toContain("mt-12");
    expect(recent.className).toContain("font-primary-bold");

    const label = screen.getByText("Personal Access Token");
    const labelRow = label.parentElement as HTMLElement;
    expect(labelRow.className).toContain("text-[var(--Neutral500)]");
    expect((labelRow.parentElement as HTMLElement).className).toContain("mt-6");

    const value = screen.getByText("figd_xxxxxxxxxxxxxxxxxx");
    expect(value.className).toContain("h-9");
    expect(value.className).toContain("border-[var(--DarkNeutral800)]");
    expect(value.className).toContain("bg-[var(--DarkNeutral200)]");
    expect(value.className).toContain("text-[var(--Neutral700)]");
  });

  it("hides the decorative icons from assistive tech at the frame sizes", () => {
    const { container } = renderCard();

    const icons = Array.from(container.querySelectorAll("svg"));
    expect(icons).toHaveLength(5);
    expect(icons.map((icon) => icon.getAttribute("width"))).toEqual([
      "16",
      "10",
      "12",
      "15",
      "15",
    ]);
    expect(icons.map((icon) => icon.getAttribute("aria-hidden"))).toEqual([
      "true",
      "true",
      "true",
      "true",
      "true",
    ]);
  });

  it("renders both actions with the warning button", () => {
    renderCard();

    for (const name of ["Awesome", "Prepare"]) {
      const button = screen.getByRole("button", { name });
      expect(button.tagName).toBe("BUTTON");
      expect(button.className).toContain("bg-background-warning-bold");
      expect(button.className).toContain("text-font-inverse");
    }
  });

  it("publishes the card as a storybook story", () => {
    const meta = stories.default;
    expect(meta.title).toBe("Components/TestCard");
    expect(meta.component).toBe(TestCard);
    expect(meta.parameters?.layout).toBe("centered");

    const Story = meta.component as ComponentType;
    const { container } = render(createElement(Story, stories.Default.args));
    expect(container.querySelector("#testElem")).toBeTruthy();
    expect(within(container).getByText("UI magician Agent")).toBeTruthy();
  });
});
