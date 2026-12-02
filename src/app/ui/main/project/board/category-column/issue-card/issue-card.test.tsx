import { render, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Issue } from "@domain/issue/issue";
import { todoIssuesMock1 } from "@domain/issue/issue.mock";
import { prioritiesMock } from "@domain/priority/priority.mock";
import { PriorityId } from "@domain/priority/priority";
import { withRemixStub } from "@app/stories/utils";
import { IssueCard } from "./issue-card";

const mediumIssue: Issue = todoIssuesMock1[0];

/** The accent each priority must carry, shared by the card's rail and its flag. */
const priorityAccent: Record<PriorityId, string> = {
  low: "green",
  medium: "yellow",
  high: "red",
};

const renderIssueCard = (issue: Issue, isSubmitting = false) =>
  render(
    withRemixStub(
      <DndProvider backend={HTML5Backend}>
        <IssueCard
          issue={issue}
          categoryId="TODO"
          isSubmitting={isSubmitting}
          handleDragging={() => {}}
        />
      </DndProvider>
    )
  );

/** jsdom reports an inline colour in its rgb() form, whatever notation it was set in. */
const rgb = (hex: string): string => {
  const value = parseInt(hex.slice(1), 16);

  return `rgb(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255})`;
};

const findWithStyle = (
  root: HTMLElement,
  property: "width" | "backgroundColor"
): HTMLElement | undefined =>
  Array.from(root.querySelectorAll<HTMLElement>("*")).find(
    (element) => element.style[property] !== ""
  );

describe("IssueCard", () => {
  it("writes the issue's priority name and gives the rail and the flag the same colour", () => {
    for (const priority of prioritiesMock) {
      const accent = priorityAccent[priority.id];
      const { container, unmount } = renderIssueCard({
        ...mediumIssue,
        priority,
      });

      const link = container.querySelector("a") as HTMLElement;
      const card = link.parentElement as HTMLElement;
      expect(card.className).toContain("border-l-[3px]");
      expect(card.className).toContain(`border-l-icon-accent-${accent}`);

      const footer = link.lastElementChild as HTMLElement;
      const priorityGroup = footer.firstElementChild as HTMLElement;
      const flag = priorityGroup.firstElementChild as HTMLElement;
      expect(flag.className).toContain(`text-icon-accent-${accent}`);

      const label = flag.nextElementSibling as HTMLElement;
      expect(label.textContent).toBe(priority.name);
      expect(label.className).toContain("uppercase");

      unmount();
    }
  });

  it("moves the short id and the owner avatar to the right of the footer, keeping the 12px inset", async () => {
    const owner = mediumIssue.asignee;
    const ownerColor = owner.color as string;
    const { container } = renderIssueCard(mediumIssue);

    const link = container.querySelector("a") as HTMLElement;
    expect(link.getAttribute("href")).toBe(`/issue/${mediumIssue.id}`);
    expect(link.textContent).toContain(mediumIssue.name);

    // 3px rail + 9px padding on the left, 12px on the other sides
    const card = link.parentElement as HTMLElement;
    expect(card.className).toContain("border-l-[3px]");
    expect(card.className).toContain("pl-[9px]");
    expect(card.className).toContain("py-3");
    expect(card.className).toContain("pr-3");

    const footer = link.lastElementChild as HTMLElement;
    expect(footer.className).toContain("justify-between");
    const priorityGroup = footer.firstElementChild as HTMLElement;
    const ownerGroup = footer.lastElementChild as HTMLElement;
    expect(priorityGroup).not.toBe(ownerGroup);
    expect(priorityGroup.className).toContain("flex");
    expect(priorityGroup.className).toContain("items-center");
    expect(priorityGroup.textContent).toContain(mediumIssue.priority.name);
    expect(ownerGroup.className).toContain("flex");
    expect(ownerGroup.className).toContain("items-center");

    const shortId = ownerGroup.firstElementChild as HTMLElement;
    expect(shortId.className).toContain("text-2xs");
    expect(shortId.textContent).toBe(mediumIssue.id.split("-")[0]);
    expect(ownerGroup.textContent).toContain(owner.name);

    const avatar = findWithStyle(ownerGroup, "width") as HTMLElement;
    expect(avatar.style.width).toBe("24px");
    const initials = await waitFor(() => {
      const element = findWithStyle(avatar, "backgroundColor");
      expect(element?.textContent).toBe("DS");
      return element as HTMLElement;
    });
    expect(initials.style.backgroundColor).toBe(rgb(ownerColor));
  });

  it("shows how many comments an issue has, and nothing at all when it has none", () => {
    const busy = renderIssueCard({ ...mediumIssue, commentsCount: 3 });
    const count = busy.container.querySelector(
      '[aria-label="3 comments"]'
    ) as HTMLElement;
    expect(count).not.toBeNull();
    expect(count.textContent).toContain("3");
    expect(count.querySelector("svg")).not.toBeNull();
    busy.unmount();

    const single = renderIssueCard({ ...mediumIssue, commentsCount: 1 });
    expect(
      single.container.querySelector('[aria-label="1 comment"]')
    ).not.toBeNull();
    single.unmount();

    for (const commentsCount of [0, undefined]) {
      const quiet = renderIssueCard({ ...mediumIssue, commentsCount });
      expect(
        quiet.container.querySelector('[aria-label$="comments"]')
      ).toBeNull();
      expect(
        quiet.container.querySelector('[aria-label$="comment"]')
      ).toBeNull();
      quiet.unmount();
    }
  });

  it("keeps the count between the short id and the avatar, in the short id's own micro-label type", () => {
    const { container } = renderIssueCard({ ...mediumIssue, commentsCount: 2 });

    const link = container.querySelector("a") as HTMLElement;
    const footer = link.lastElementChild as HTMLElement;
    const ownerGroup = footer.lastElementChild as HTMLElement;
    const shortId = ownerGroup.firstElementChild as HTMLElement;
    const count = shortId.nextElementSibling as HTMLElement;

    expect(count.textContent).toBe("2");
    // the avatar comes after the count, so the count never sits on the card's edge
    const avatar = count.nextElementSibling as HTMLElement;
    expect(findWithStyle(avatar, "width")).not.toBeUndefined();

    // the short id's own size and colour tokens, so the count reads in every theme
    expect(count.className).toContain("text-2xs");
    expect(count.className).toContain("text-font-subtlest");
    // gap-1 inside the count, gap-2 between it, the short id and the avatar
    expect(count.className).toContain("gap-1");
    expect(ownerGroup.className).toContain("gap-2");

    // the glyph is dimmed, so the number reads before it
    const glyph = count.querySelector("svg") as SVGElement;
    expect(glyph.getAttribute("class")).toBe("opacity-75");
  });

  it("dims a submitting card and detaches its drag handle, leaving an idle card undimmed and draggable", () => {
    const submitting = renderIssueCard(mediumIssue, true);
    const submittingWrapper = submitting.container
      .firstElementChild as HTMLElement;
    const submittingCard = submittingWrapper.firstElementChild as HTMLElement;
    expect(submittingCard.className).toContain("opacity-50");
    expect(submittingWrapper.getAttribute("draggable")).toBeNull();
    submitting.unmount();

    const idle = renderIssueCard(mediumIssue, false);
    const idleWrapper = idle.container.firstElementChild as HTMLElement;
    const idleCard = idleWrapper.firstElementChild as HTMLElement;
    expect(idleCard.className).not.toContain("opacity-50");
    expect(idleWrapper.getAttribute("draggable")).toBe("true");
  });
});
