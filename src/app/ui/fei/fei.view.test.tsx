import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import type { MetaFunction } from "react-router";
import { describe, expect, test } from "vitest";
import routes from "@app/routes";
import FeiRoute, { meta } from "@app/routes/fei";
import { FeiView } from "./fei.view";

const WORDMARK = "Fei";

describe("Fei page", () => {
  test("shows the wordmark and nothing else", () => {
    const { container } = render(<FeiRoute />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      WORDMARK
    );
    // "No extra text": the page holds the wordmark and nothing more.
    expect(container.textContent).toBe(WORDMARK);
    // "No decorations": the white panel has the wordmark as its only child.
    expect(container.firstElementChild).toHaveProperty("childElementCount", 1);
  });

  test("fills the page with a white, centred background", () => {
    const { container } = render(<FeiView />);

    // jsdom has no layout engine, so the utilities that carry the white,
    // full-height, centred panel are what a test can pin down.
    expect(container.firstElementChild).toHaveClass(
      "bg-white",
      "h-full",
      "flex",
      "flex-center"
    );
  });

  test("sets the wordmark in large red type", () => {
    render(<FeiView />);

    // jsdom applies no stylesheet, so the utilities that carry the size and
    // the palette red are what a test can pin down. The red is the palette
    // variable rather than a semantic font token, so it stays put across themes.
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass(
      "text-8xl",
      "text-[var(--Red600)]",
      "font-primary-black"
    );
  });

  test("titles the page with the wordmark", () => {
    expect(meta({} as Parameters<MetaFunction>[0])).toEqual([
      { title: WORDMARK },
    ]);
  });

  test("is served at /fei", () => {
    const feiRoute = routes.find(
      (entry) => "path" in entry && entry.path === "fei"
    );

    expect(feiRoute).toMatchObject({ file: "routes/fei.tsx" });
  });
});
