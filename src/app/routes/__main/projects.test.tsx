import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { ErrorBoundary } from "./projects";

const FAILURE_MESSAGE = "The projects page failed. Navigate to the home page";

const renderProjectsErrorScreen = () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  const view = render(
    <ErrorBoundary error={new Error("Failed to load projects")} />
  );
  consoleError.mockRestore();
  return view;
};

afterEach(cleanup);

describe("projects route error boundary", () => {
  it("renders the shared illustrated error screen", () => {
    renderProjectsErrorScreen();

    const illustration = document.querySelector("img");
    expect(illustration?.getAttribute("src")).toBe("/images/error-500.svg");
    expect(illustration?.getAttribute("alt")).toBe("Server error");
  });

  it("turns the failure message into a link back to the home page", () => {
    renderProjectsErrorScreen();

    const link = document.querySelector("a");
    expect(link?.textContent).toBe(FAILURE_MESSAGE);
    expect(link?.getAttribute("href")).toBe("/");
  });

  it("centres the error screen in a full-height wrapper", () => {
    const { container } = renderProjectsErrorScreen();

    const wrapper = container.firstElementChild;
    expect(wrapper?.className).toContain("flex");
    expect(wrapper?.className).toContain("h-full");
    expect(wrapper?.className).toContain("items-center");
    expect(wrapper?.className).toContain("justify-center");
  });

  it("replaces the bare /projects ERROR heading and its dead-colour link", () => {
    const { container } = renderProjectsErrorScreen();

    expect(container.querySelector("h1")).toBeNull();
    expect(container.textContent).not.toContain("/projects ERROR");

    const link = container.querySelector("a");
    expect(link?.className).toContain("text-link");
    expect(link?.className).not.toContain("text-primary-main");
  });
});
