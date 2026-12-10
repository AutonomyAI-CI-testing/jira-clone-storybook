import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TestCard } from "./TestCard";
import testCardStories from "./TestCard.stories";

describe("TestCard", () => {
  it("renders the frame at #testElem as the component's root element", () => {
    const { container } = render(<TestCard />);

    const card = document.getElementById("testElem");

    expect(card).not.toBeNull();
    expect(container.firstElementChild).toBe(card);
    expect(card).toHaveTextContent("UI magician Agent");
  });

  it("renders the panel header, the collapsed row, the Add New Design row and the Recent Breakdowns heading", () => {
    render(<TestCard />);

    expect(screen.getByText("UI magician Agent")).toHaveClass("text-xs", "text-font");
    expect(screen.getByText("From entire frame to a singl...")).toHaveClass(
      "text-2xs",
      "text-font-subtle",
    );
    expect(screen.getByText("Add New Design")).toHaveClass("text-xs", "text-font");
    expect(screen.getByText("Recent Breakdowns")).toBeInTheDocument();
  });

  it("renders the Add New Design form with two labelled, read-only fields and two inert buttons", () => {
    render(<TestCard />);

    const token = screen.getByLabelText("Personal Access Token");
    expect(token).toHaveAttribute("id", "test-card-access-token");
    expect(token).toHaveAttribute("placeholder", "figd_xxxxxxxxxxxxxxxxxx");
    expect(token).toHaveAttribute("type", "text");
    expect((token as HTMLInputElement).readOnly).toBe(true);

    const designUrl = screen.getByLabelText("Design URL");
    expect(designUrl).toHaveAttribute("id", "test-card-design-url");
    expect(designUrl).toHaveAttribute("placeholder", "https://www.figma.com/file/:");
    expect((designUrl as HTMLInputElement).readOnly).toBe(true);

    const buttons = [
      screen.getByRole("button", { name: "Awesome" }),
      screen.getByRole("button", { name: "Prepare" }),
    ];

    for (const button of buttons) {
      expect(button).toHaveAttribute("type", "button");
    }
  });

  it("keeps every icon decorative so the labels are the only text a screen reader reads", () => {
    const { container } = render(<TestCard />);

    const icons = container.querySelectorAll("svg");

    expect(icons).toHaveLength(5);
    for (const icon of icons) {
      expect(icon).toHaveAttribute("aria-hidden", "true");
    }
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("mounts the frame through the Storybook story in the dark theme", () => {
    expect(testCardStories.globals).toEqual({ theme: "dark" });

    const Story = testCardStories.component!;
    const { container } = render(<Story />);

    expect(container.firstElementChild).toBe(document.getElementById("testElem"));
  });
});
