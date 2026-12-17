import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { usersMock } from "@domain/user/user.mock";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { CreateProjectPanelView } from "./create-project-panel.view";

const MEMBERS_LABEL = "Members";

// jsdom implements neither matchMedia (read by ThemeProvider) nor
// ResizeObserver (read by Radix's Checkbox), so both are stubbed here.
window.matchMedia = (query: string): MediaQueryList =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList;

globalThis.ResizeObserver = class {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
} as unknown as typeof ResizeObserver;

const renderPanel = (): void => {
  render(
    withRemixStub(
      withMainContext(() => <CreateProjectPanelView users={usersMock} />)
    )
  );
};

describe("CreateProjectPanelView member list", () => {
  it("names the list of people 'Members'", () => {
    renderPanel();

    const members = screen.getByRole("list", { name: MEMBERS_LABEL });

    expect(within(members).getAllByRole("listitem")).toHaveLength(
      usersMock.length
    );
    usersMock.forEach((user) => {
      expect(within(members).getByText(user.name)).toBeTruthy();
    });
  });

  it("shows the Members label in the panel's label style, above the list", () => {
    renderPanel();

    const label = screen.getByText(MEMBERS_LABEL);

    expect(label.tagName).toBe("P");
    expect(label.className).toContain("font-primary-black");

    const list = screen.getByRole("list");
    const listFollowsLabel =
      label.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING;

    expect(listFollowsLabel).toBeTruthy();
  });
});
