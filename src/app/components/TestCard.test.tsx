import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TestCard } from "./TestCard";

afterEach(cleanup);

/**
 * TestCard is a presentational reproduction of the attached Figma frame, so its
 * regression tests pin both the exact content the frame fixes and the exact
 * Tailwind class list that carries each measured colour, size and offset.
 */
const classesOf = (element: Element | null): string[] =>
  element === null ? ["<no element>"] : [...element.classList].sort();

const sorted = (classes: string[]): string[] => [...classes].sort();

describe("TestCard", () => {
  it("roots the panel at div#testElem with the dark 254px surface", () => {
    const { container } = render(<TestCard />);

    const panel = container.querySelector("#testElem");

    expect(panel?.tagName).toBe("DIV");
    expect(container.firstElementChild).toBe(panel);
    expect(classesOf(panel)).toEqual(
      sorted([
        "flex",
        "w-[254px]",
        "flex-col",
        "bg-[#000000]",
        "px-5",
        "pb-[62px]",
        "pt-5",
        "font-primary",
        "text-[11.5px]",
        "leading-[13.92px]",
        "text-[#a4a4a3]",
      ])
    );
  });

  it("renders the UI magician Agent header with its gear glyph", () => {
    render(<TestCard />);

    const title = screen.getByText("UI magician Agent");

    expect(title.tagName).toBe("P");
    expect(classesOf(title)).toEqual(
      sorted([
        "font-primary-bold",
        "text-[13.5px]",
        "leading-[16.34px]",
        "text-[#b5b5b5]",
      ])
    );

    const headerRow = title.parentElement;

    expect(classesOf(headerRow)).toEqual(
      sorted(["flex", "items-start", "justify-between"])
    );

    const gear = headerRow?.querySelector("svg") ?? null;

    expect(gear).not.toBeNull();
    expect(classesOf(gear)).toEqual(sorted(["shrink-0", "text-[#b5b5b5]"]));
  });

  it("renders the collapsed row with its truncated summary and up chevron", () => {
    render(<TestCard />);

    const summary = screen.getByText("From entire frame to a singl...");

    expect(classesOf(summary)).toEqual(sorted(["truncate", "text-[#8b9291]"]));

    const row = summary.parentElement;

    expect(classesOf(row)).toEqual(
      sorted(["mt-[18px]", "flex", "items-center", "gap-[9px]"])
    );

    const chevron = row?.querySelector("svg") ?? null;

    expect(classesOf(chevron)).toEqual(
      sorted(["ml-[3px]", "shrink-0", "text-[#8b9291]"])
    );
    expect(chevron?.getAttribute("width")).toBe("8");
    expect(chevron?.getAttribute("height")).toBe("5");
  });

  it("renders the Add New Design section header", () => {
    render(<TestCard />);

    const heading = screen.getByText("Add New Design");

    expect(heading.tagName).toBe("P");
    expect(classesOf(heading)).toEqual(
      sorted([
        "font-primary-bold",
        "text-[13.5px]",
        "leading-[16.34px]",
        "text-[#b2b2b1]",
      ])
    );

    const row = heading.parentElement;

    expect(classesOf(row)).toEqual(
      sorted(["mt-[77px]", "flex", "items-center", "gap-[5px]"])
    );

    const chevron = row?.querySelector("svg") ?? null;

    expect(classesOf(chevron)).toEqual(
      sorted(["ml-[6px]", "shrink-0", "text-[#b2b2b1]"])
    );
    expect(chevron?.getAttribute("width")).toBe("12");
    expect(chevron?.getAttribute("height")).toBe("8");
  });

  it("renders the two labelled dark input boxes", () => {
    render(<TestCard />);

    const tokenLabel = screen.getByText("Personal Access Token");

    expect(tokenLabel.tagName).toBe("SPAN");

    const tokenLabelRow = tokenLabel.parentElement;

    expect(classesOf(tokenLabelRow)).toEqual(
      sorted(["flex", "items-center", "gap-2", "mt-[28px]"])
    );
    expect(classesOf(tokenLabelRow?.querySelector("svg") ?? null)).toEqual([
      "shrink-0",
    ]);

    const tokenBox = screen.getByText("figd_xxxxxxxxxxxxxxxxxx");

    expect(tokenLabelRow?.nextElementSibling).toBe(tokenBox);
    expect(classesOf(tokenBox)).toEqual(
      sorted([
        "mt-[10px]",
        "flex",
        "h-[36px]",
        "items-center",
        "border",
        "border-[#a5adad]",
        "bg-[#272822]",
        "px-[19px]",
        "text-[#737470]",
      ])
    );

    const urlLabel = screen.getByText("Design URL");

    expect(urlLabel.tagName).toBe("SPAN");

    const urlLabelRow = urlLabel.parentElement;

    expect(classesOf(urlLabelRow)).toEqual(
      sorted(["flex", "items-center", "gap-2", "mt-[13px]"])
    );
    expect(classesOf(urlLabelRow?.querySelector("svg") ?? null)).toEqual([
      "shrink-0",
    ]);

    const urlBox = screen.getByText("https://www.figma.com/file/:");

    expect(urlLabelRow?.nextElementSibling).toBe(urlBox);
    expect(classesOf(urlBox)).toEqual(
      sorted([
        "mt-[11px]",
        "flex",
        "h-[37px]",
        "items-center",
        "border-2",
        "border-[#929291]",
        "bg-[#272822]",
        "px-5",
        "text-[10.5px]",
        "leading-[12.71px]",
        "text-[#71726e]",
      ])
    );
  });

  it("renders the two orange buttons side by side", () => {
    render(<TestCard />);

    const awesome = screen.getByText("Awesome");
    const prepare = screen.getByText("Prepare");

    const buttonClasses = sorted([
      "flex",
      "h-[37px]",
      "w-[85px]",
      "items-center",
      "justify-center",
      "rounded",
      "bg-[#843a17]",
      "text-[#8c8078]",
    ]);

    expect(classesOf(awesome)).toEqual(buttonClasses);
    expect(classesOf(prepare)).toEqual(buttonClasses);

    const row = awesome.parentElement;

    expect(classesOf(row)).toEqual(
      sorted(["mt-[23px]", "flex", "justify-center", "gap-[17px]"])
    );
    expect(row?.firstElementChild).toBe(awesome);
    expect(row?.lastElementChild).toBe(prepare);
  });

  it("renders the Recent Breakdowns heading", () => {
    render(<TestCard />);

    const heading = screen.getByText("Recent Breakdowns");

    expect(heading.tagName).toBe("P");
    expect(classesOf(heading)).toEqual(
      sorted([
        "mt-[46px]",
        "font-primary-bold",
        "text-[13.5px]",
        "leading-[16.34px]",
        "text-[#b0b0b0]",
      ])
    );
  });
});
