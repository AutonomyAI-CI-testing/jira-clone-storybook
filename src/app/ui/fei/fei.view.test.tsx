import { render, screen } from "@testing-library/react";
import type { MetaArgs } from "react-router";
import { describe, expect, test } from "vitest";

import routes from "@app/routes";
import FeiRoute, { meta } from "@app/routes/fei";
import { FeiView } from "./fei.view";

const classesOf = (element: Element): string[] => [...element.classList].sort();

const getFeiHeading = (): HTMLElement =>
  screen.getByRole("heading", { level: 1, name: "Fei" });

describe("FeiView", () => {
  test("shows only the word Fei, centred on a white page, in large red type", () => {
    const { container } = render(<FeiView />);

    const heading = getFeiHeading();
    const page = container.firstElementChild;

    expect(heading.textContent).toBe("Fei");

    // The page is one wrapper holding the heading, and nothing else.
    expect(container.children).toHaveLength(1);
    expect(page?.children).toHaveLength(1);
    expect(page?.firstElementChild).toBe(heading);
    expect(document.body.textContent).toBe("Fei");
    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByRole("navigation")).toBeNull();

    // Full-height white page, heading centred in it.
    expect(classesOf(page as Element)).toEqual([
      "bg-white",
      "flex",
      "items-center",
      "justify-center",
      "min-h-screen",
      "w-full",
    ]);

    // Large red type. The red is the fixed palette value (--Red600), not the
    // themed text-font-danger token: this page stays white in all five themes,
    // while text-font-danger turns pale pink in dark/lava/lime/barbie.
    expect(classesOf(heading)).toEqual([
      "font-primary-black",
      "text-8xl",
      "text-[var(--Red600)]",
    ]);
  });
});

describe("the fei route module", () => {
  test("renders the Fei page and titles the document Fei", () => {
    render(<FeiRoute />);

    expect(getFeiHeading().textContent).toBe("Fei");
    expect(document.body.textContent).toBe("Fei");
    expect(meta({} as MetaArgs)).toEqual([{ title: "Fei" }]);
  });
});

describe("the route table", () => {
  test("reaches the Fei page through the fei path", () => {
    const feiRoute = routes.find((entry) => entry.path === "fei");

    expect(feiRoute).toMatchObject({ path: "fei", file: "routes/fei.tsx" });

    render(<FeiRoute />);
    expect(getFeiHeading().textContent).toBe("Fei");
  });

  test("keeps the routes it already had", () => {
    expect(routes.map((entry) => [entry.path, entry.file])).toEqual([
      [undefined, "routes/index.tsx"],
      ["fei", "routes/fei.tsx"],
      ["login", "routes/login.tsx"],
      ["action/logout", "routes/action/logout.tsx"],
      ["action/set-theme", "routes/action/set-theme.tsx"],
      [undefined, "routes/__main.tsx"],
      ["*", "routes/404.tsx"],
    ]);
  });
});
