import { render } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, test } from "vitest";

import routes from "../routes";
import FeiRoute, { meta } from "./fei";

/** Asserts every Tailwind utility the page relies on is present on the element. */
function expectClasses(element: Element | null, classes: string[]) {
  expect(element, "expected the element to exist").not.toBeNull();

  for (const className of classes) {
    expect(
      element?.classList.contains(className),
      `expected <${element?.tagName.toLowerCase()}> to carry "${className}"`
    ).toBe(true);
  }
}

describe("Fei page", () => {
  test("shows nothing but the word Fei, large and red, centered on white", () => {
    const { container } = render(<FeiRoute />);

    // No extra text: the whole page reads exactly "Fei".
    expect(container.textContent).toBe("Fei");

    const wordmark = container.querySelector("h1");
    if (!(wordmark instanceof HTMLHeadingElement)) {
      throw new Error("expected the wordmark to be an <h1>");
    }
    expect(wordmark.textContent).toBe("Fei");
    // Large red type, taken from the palette's red rather than a theme token
    // so the page keeps its colour whichever theme is active.
    expectClasses(wordmark, ["text-8xl", "text-[var(--Red600)]"]);

    // White background with the wordmark centered on it.
    const page = wordmark.parentElement;
    expectClasses(page, [
      "bg-white",
      "flex",
      "items-center",
      "justify-center",
      "min-h-full",
      "w-full",
    ]);

    // No decorations: nothing but the wordmark.
    expect(container.querySelectorAll("img, svg, button, a")).toHaveLength(0);
  });

  test("is the page served at /fei", () => {
    const feiEntry = routes.find((entry) => entry.path === "fei");

    // The URL is registered against this page's module, or /fei 404s.
    expect(feiEntry).toBeDefined();
    expect(feiEntry?.file).toBe("routes/fei.tsx");
    // Top-level route: it renders on its own, outside the __main layout chrome.
    expect(feiEntry?.children).toBeUndefined();

    // Driving the registered path renders the page the person sees.
    const Stub = createRoutesStub([
      { path: feiEntry?.path, Component: FeiRoute },
    ]);
    const { container } = render(<Stub initialEntries={["/fei"]} />);

    expect(container.textContent).toBe("Fei");
  });

  test("titles the document Fei", () => {
    expect(meta({} as unknown as Parameters<typeof meta>[0])).toEqual([
      { title: "Fei" },
    ]);
  });
});
