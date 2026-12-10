import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { FeiView } from "./fei.view";

describe("FeiView", () => {
  it("shows the word Fei and nothing else", () => {
    const { container } = render(<FeiView />);

    expect(container.textContent).toBe("Fei");
    expect(screen.getAllByRole("heading")).toHaveLength(1);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(container.querySelectorAll("svg")).toHaveLength(0);
  });

  it("covers the page in black and centres the word", () => {
    const { container } = render(<FeiView />);
    const page = container.firstElementChild as HTMLElement;

    expect(page).toHaveClass("h-full", "w-full", "bg-black");
    expect(page).toHaveClass("flex", "items-center", "justify-center");
  });

  it("sets Fei in large green type", () => {
    render(<FeiView />);
    const heading = screen.getByRole("heading", { level: 1 });

    expect(heading.tagName).toBe("H1");
    expect(heading).toHaveClass("text-8xl");
    expect(heading).toHaveClass("text-icon-accent-green");
    expect(heading).toHaveClass("font-primary-black");
  });
});
