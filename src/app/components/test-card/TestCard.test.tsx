import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { TestCard } from "./TestCard";

const ICON_DIRECTORY = "/images/test-card";

/**
 * The four exports the design ships, in the order the panel shows them: the
 * settings gear, the collapse chevron, the section chevron, and the info glyph
 * that both field labels use.
 */
const ICON_SOURCES = [
  `${ICON_DIRECTORY}/settings.png`,
  `${ICON_DIRECTORY}/chevron-collapse.png`,
  `${ICON_DIRECTORY}/chevron-section.png`,
  `${ICON_DIRECTORY}/info.png`,
  `${ICON_DIRECTORY}/info.png`,
];

const renderCard = () => {
  const view = render(<TestCard />);
  const root = view.container.firstElementChild as HTMLElement;

  return { ...view, root };
};

describe("TestCard", () => {
  it("renders the frame the preview mounts: the 254 x 508 dark panel under id testElem", () => {
    const { root } = renderCard();

    expect(root.id).toBe("testElem");
    expect(root.className).toContain("w-[254px]");
    expect(root.className).toContain("min-h-[508px]");
    expect(root.className).toContain("bg-[#1C1D17]");

    expect(screen.getByText("UI magician Agent")).toBeTruthy();
    expect(screen.getByText("From entire frame to a singl...")).toBeTruthy();
    expect(screen.getByText("Add New Design")).toBeTruthy();
    expect(screen.getByText("Recent Breakdowns")).toBeTruthy();
  });

  it("renders the four exported icons and keeps them decorative", () => {
    const { container } = renderCard();

    const icons = Array.from(container.querySelectorAll("img"));

    expect(icons.map((icon) => icon.getAttribute("src"))).toEqual(ICON_SOURCES);
    expect(icons.map((icon) => icon.getAttribute("alt"))).toEqual(
      ICON_SOURCES.map(() => "")
    );

    expect(screen.getByRole("button", { name: "Open settings" })).toBeTruthy();
  });

  it("renders the frame's fields and actions as inert placeholders that never submit", () => {
    const onSubmit = vi.fn();
    const { container } = render(
      <form onSubmit={onSubmit}>
        <TestCard />
      </form>
    );

    const tokenField = screen.getByPlaceholderText("figd_xxxxxxxxxxxxxxxxxx");
    expect(tokenField.getAttribute("type")).toBe("text");
    expect(screen.getByLabelText(/Personal Access Token/)).toBe(tokenField);

    const urlField = screen.getByPlaceholderText(
      "https://www.figma.com/file/:"
    );
    expect(urlField.getAttribute("type")).toBe("text");
    expect(screen.getByLabelText(/Design URL/)).toBe(urlField);

    const actions = [
      screen.getByRole("button", { name: "Open settings" }),
      screen.getByRole("button", { name: "Awesome" }),
      screen.getByRole("button", { name: "Prepare" }),
    ];
    expect(actions.map((action) => action.getAttribute("type"))).toEqual([
      "button",
      "button",
      "button",
    ]);

    const panelBefore = container.innerHTML;
    for (const action of actions) {
      fireEvent.click(action);
    }
    expect(onSubmit).not.toHaveBeenCalled();
    expect(container.querySelector("#testElem")).not.toBeNull();
    // The panel holds no state: pressing its controls changes nothing on screen.
    expect(container.innerHTML).toBe(panelBefore);
  });
});
