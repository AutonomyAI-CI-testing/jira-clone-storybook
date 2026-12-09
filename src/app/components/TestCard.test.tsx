import { render, within } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { describe, expect, it } from "vitest";

import * as stories from "./TestCard.stories";
import { TestCard } from "./TestCard";

const CARD_ID = "testElem";
const INFO_ICON_SRC = "/images/test-card/info.png";

const classesOf = (element: Element): string[] =>
  (element.getAttribute("class") ?? "").split(/\s+/).filter(Boolean);

const expectClasses = (element: Element, expected: string[]): void => {
  expect(classesOf(element)).toEqual(expect.arrayContaining(expected));
};

const parentOf = (element: Element): HTMLElement => {
  const { parentElement } = element;
  if (!parentElement) {
    throw new Error(`expected ${element.tagName} to have a parent element`);
  }
  return parentElement;
};

const imageWithSrc = (root: HTMLElement, src: string): HTMLImageElement => {
  const element = root.querySelector<HTMLImageElement>(`img[src="${src}"]`);
  if (!element) {
    throw new Error(`expected an image with src "${src}"`);
  }
  return element;
};

const renderCard = (): HTMLElement => {
  const { container } = render(<TestCard />);
  const card = container.querySelector<HTMLElement>(`#${CARD_ID}`);
  if (!card) {
    throw new Error(`expected TestCard to render a #${CARD_ID} root`);
  }
  return card;
};

describe("TestCard", () => {
  it("renders the 254x508 dark card with the agent header and its gear icon", () => {
    const card = renderCard();

    expectClasses(card, ["w-[254px]", "min-h-[508px]", "bg-[#1c1d17]"]);

    const title = within(card).getByText("UI magician Agent");
    expectClasses(title, [
      "font-primary-bold",
      "text-[13.5px]",
      "leading-[16.34px]",
      "text-[#b5b5b5]",
    ]);
    expectClasses(parentOf(title), ["flex", "items-start", "justify-between"]);

    const gear = within(card).getByAltText("Settings");
    expect(gear.getAttribute("src")).toBe("/images/test-card/gear.png");
    expectClasses(gear, ["h-4", "w-[14px]"]);
  });

  it("renders the summary row under the header", () => {
    const card = renderCard();

    const summary = within(card).getByText("From entire frame to a singl...");
    expectClasses(summary, [
      "font-primary-bold",
      "text-[11.5px]",
      "leading-[13.92px]",
      "text-[#8b9291]",
    ]);
    expectClasses(parentOf(summary), ["flex", "items-center", "gap-[9px]"]);

    expectClasses(imageWithSrc(card, "/images/test-card/chevron-small.png"), [
      "h-[5px]",
      "w-2",
    ]);
  });

  it("renders the Add New Design section heading", () => {
    const card = renderCard();

    const heading = within(card).getByText("Add New Design");
    expectClasses(heading, [
      "font-primary-bold",
      "text-[13.5px]",
      "leading-[16.34px]",
      "text-[#b2b2b1]",
    ]);
    expectClasses(parentOf(heading), ["flex", "items-center", "gap-[5px]"]);

    expectClasses(imageWithSrc(card, "/images/test-card/chevron.png"), [
      "h-2",
      "w-3",
    ]);
  });

  it("renders the Personal Access Token field with its value and info icon", () => {
    const card = renderCard();

    const label = within(card).getByText("Personal Access Token");
    expectClasses(label, [
      "font-primary-bold",
      "text-[11.5px]",
      "leading-[13.92px]",
      "text-[#a4a4a3]",
    ]);
    expectClasses(parentOf(label), ["relative", "flex", "items-center"]);

    const info = within(parentOf(label)).getByAltText(
      "Where to find your personal access token"
    );
    expect(info.getAttribute("src")).toBe(INFO_ICON_SRC);
    expectClasses(info, ["absolute", "left-[153px]", "h-[15px]", "w-[15px]"]);

    const value = within(card).getByText("figd_xxxxxxxxxxxxxxxxxx");
    expectClasses(value, [
      "font-primary-bold",
      "text-[11.5px]",
      "leading-[13.92px]",
      "text-[#737470]",
    ]);
    expectClasses(parentOf(value), [
      "flex",
      "h-9",
      "w-full",
      "items-center",
      "bg-[#272822]",
    ]);
  });

  it("renders the Design URL field with its value and info icon", () => {
    const card = renderCard();

    const label = within(card).getByText("Design URL");
    expectClasses(label, [
      "font-primary-bold",
      "text-[11.5px]",
      "leading-[13.92px]",
      "text-[#a3a3a2]",
    ]);
    expectClasses(parentOf(label), ["relative", "flex", "items-center"]);

    const info = within(parentOf(label)).getByAltText(
      "The Figma file URL to import"
    );
    expect(info.getAttribute("src")).toBe(INFO_ICON_SRC);
    expectClasses(info, ["absolute", "left-20", "h-[15px]", "w-[15px]"]);

    const value = within(card).getByText("https://www.figma.com/file/:");
    expectClasses(value, [
      "font-primary-bold",
      "text-[10.5px]",
      "leading-[12.71px]",
      "text-[#71726e]",
    ]);
    expectClasses(parentOf(value), [
      "flex",
      "h-[37px]",
      "w-full",
      "items-center",
      "bg-[#272822]",
    ]);
  });

  it("renders the Awesome and Prepare buttons, in that order", () => {
    const card = renderCard();

    const buttons = within(card).getAllByRole("button");
    expect(buttons.map((button) => button.textContent)).toEqual([
      "Awesome",
      "Prepare",
    ]);

    for (const button of buttons) {
      expect(button.getAttribute("type")).toBe("button");
      expectClasses(button, [
        "h-[37px]",
        "w-[85px]",
        "rounded",
        "bg-[#843a17]",
      ]);
    }

    expectClasses(parentOf(buttons[0]), ["flex", "gap-[17px]"]);
  });

  it("renders the Recent Breakdowns heading", () => {
    const card = renderCard();

    const heading = within(card).getByRole("heading", {
      level: 2,
      name: "Recent Breakdowns",
    });
    expectClasses(heading, [
      "mt-[46px]",
      "font-primary-bold",
      "text-[13.5px]",
      "leading-[16.34px]",
      "text-[#b0b0b0]",
    ]);
  });
});

describe("TestCard story", () => {
  it("shows the card through the Default story", () => {
    const { Default } = composeStories(stories);

    const { container } = render(<Default />);

    expect(container.querySelector(`#${CARD_ID}`)).not.toBeNull();
  });
});
