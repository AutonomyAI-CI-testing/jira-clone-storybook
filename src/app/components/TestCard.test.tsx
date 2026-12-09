import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TestCard } from "./TestCard";

const classesOf = (element: Element) => Array.from(element.classList).sort();

/** The vertical spacing a section carries, whatever the rest of its classes are. */
const marginsOf = (element: Element) =>
  Array.from(element.classList).filter((name) => /^(m|mt|mb|my)-/.test(name));

describe("TestCard at full size", () => {
  it("renders the card root at its intended 254px width", () => {
    const { container } = render(<TestCard />);
    const card = container.firstElementChild as HTMLElement;

    expect(card.id).toBe("testElem");
    expect(classesOf(card)).toEqual([
      "bg-elevation-surface",
      "dark",
      "flex",
      "flex-col",
      "font-primary",
      "p-5",
      "text-font",
      "w-[254px]",
    ]);
    expect(screen.getByText("UI magician Agent")).toBeDefined();
  });

  it("keeps the design's spacing between the card's sections", () => {
    render(<TestCard />);

    const summaryRow = screen.getByText(
      "From entire frame to a singl..."
    ).parentElement;
    expect(marginsOf(summaryRow as HTMLElement)).toEqual(["mt-4"]);

    const addDesignBlock =
      screen.getByText("Add New Design").parentElement?.parentElement;
    expect(marginsOf(addDesignBlock as HTMLElement)).toEqual(["mt-16"]);

    const tokenField = screen.getByLabelText(
      "Personal Access Token"
    ).parentElement;
    expect(marginsOf(tokenField as HTMLElement)).toEqual(["mt-7"]);

    const urlField = screen.getByLabelText("Design URL").parentElement;
    expect(marginsOf(urlField as HTMLElement)).toEqual(["mt-3"]);

    const actionsRow = screen.getByRole("button", {
      name: "Awesome",
    }).parentElement;
    expect(marginsOf(actionsRow as HTMLElement)).toEqual(["mt-5"]);

    expect(marginsOf(screen.getByText("Recent Breakdowns"))).toEqual(["mt-12"]);
  });

  it("wires both fields to their own label, id and placeholder", async () => {
    const user = userEvent.setup();
    render(<TestCard />);

    const tokenInput = screen.getByLabelText(
      "Personal Access Token"
    ) as HTMLInputElement;
    expect(tokenInput.id).toBe("test-card-token");
    expect(tokenInput.name).toBe("test-card-token");
    expect(tokenInput.getAttribute("type")).toBe("text");
    expect(tokenInput.autocomplete).toBe("off");
    expect(tokenInput.placeholder).toBe("figd_xxxxxxxxxxxxxxxxxx");
    expect(
      (tokenInput.previousElementSibling as HTMLLabelElement).htmlFor
    ).toBe("test-card-token");

    const urlInput = screen.getByLabelText("Design URL") as HTMLInputElement;
    expect(urlInput.id).toBe("test-card-url");
    expect(urlInput.name).toBe("test-card-url");
    expect(urlInput.getAttribute("type")).toBe("text");
    expect(urlInput.autocomplete).toBe("off");
    expect(urlInput.placeholder).toBe("https://www.figma.com/file/:");
    expect((urlInput.previousElementSibling as HTMLLabelElement).htmlFor).toBe(
      "test-card-url"
    );

    await user.type(tokenInput, "figd_abc");
    await user.type(urlInput, "https://www.figma.com/file/xyz");
    expect(tokenInput.value).toBe("figd_abc");
    expect(urlInput.value).toBe("https://www.figma.com/file/xyz");
  });

  it("renders the design's icons with their source, size and alt", () => {
    const { container } = render(<TestCard />);

    const icons = Array.from(container.querySelectorAll("img")).map((icon) => ({
      src: icon.getAttribute("src"),
      alt: icon.getAttribute("alt"),
      width: icon.getAttribute("width"),
      height: icon.getAttribute("height"),
    }));

    expect(icons).toEqual([
      {
        src: "/images/test-card/settings.png",
        alt: "Settings",
        width: "14",
        height: "16",
      },
      {
        src: "/images/test-card/chevron-summary.png",
        alt: "",
        width: "8",
        height: "5",
      },
      {
        src: "/images/test-card/chevron.png",
        alt: "",
        width: "12",
        height: "8",
      },
      {
        src: "/images/test-card/info.png",
        alt: "Where to find your personal access token",
        width: "15",
        height: "15",
      },
      {
        src: "/images/test-card/info-url.png",
        alt: "Which design the URL should point to",
        width: "15",
        height: "15",
      },
    ]);
  });

  it("renders both action buttons at the design's 85px width", () => {
    render(<TestCard />);

    const buttons = [
      screen.getByRole("button", { name: "Awesome" }),
      screen.getByRole("button", { name: "Prepare" }),
    ];

    for (const button of buttons) {
      expect(button.getAttribute("type")).toBe("button");
      expect(classesOf(button)).toEqual([
        "bg-background-warning-bold",
        "py-2",
        "rounded",
        "text-font-inverse",
        "text-xs",
        "w-[85px]",
      ]);
    }
  });
});
