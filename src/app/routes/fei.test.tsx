import { render } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";

import FeiRoute, { meta } from "./fei";
import routes from "../routes";

/**
 * `route()` from `@react-router/dev/routes` returns the plain config object when
 * the React Router vite plugin is not running (which is the case under vitest),
 * so the registered route tree can be inspected and driven directly.
 */
type RouteEntry = {
  path?: string;
  file?: string;
  index?: boolean;
  children?: RouteEntry[];
};

const routeConfig = routes as unknown as RouteEntry[];

const collectPaths = (entries: RouteEntry[]): string[] =>
  entries.flatMap((entry) => [
    ...(entry.path ? [entry.path] : []),
    ...(entry.children ? collectPaths(entry.children) : []),
  ]);

/** The component each registered route file resolves to, so a config entry can be rendered. */
const routeModules: Record<string, typeof FeiRoute> = {
  "routes/fei.tsx": FeiRoute,
};

describe("Fei page", () => {
  it("Fei page: shows only the word Fei, centred in large red type on a white page", () => {
    const { container } = render(<FeiRoute />);

    const page = container.querySelector("main");
    expect(page).not.toBeNull();
    expect(page).toHaveClass(
      "grid",
      "h-full",
      "place-items-center",
      "bg-white"
    );

    const heading = container.querySelector("h1");
    expect(heading).not.toBeNull();
    expect(heading).toHaveTextContent("Fei");
    // The page pins its own white background, so the heading uses the fixed
    // Red600 primitive rather than the theme-dependent `text-font-danger` token.
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-6xl",
      "text-[var(--Red600)]"
    );

    // "No extra text, no decorations, no variations": the page holds the
    // heading and nothing else at all.
    expect(container.querySelectorAll("*")).toHaveLength(2);
    expect(container.textContent).toBe("Fei");
  });

  it("Fei page: is registered at /fei outside the app shell, and that entry renders the page", () => {
    const feiEntries = routeConfig.filter((entry) => entry.path === "fei");
    expect(feiEntries).toHaveLength(1);
    expect(feiEntries[0].file).toBe("routes/fei.tsx");

    // Top level: the /fei entry is a direct child of the exported config, so it
    // never passes through the layout that adds the header and sidebars.
    const shell = routeConfig.find(
      (entry) => entry.file === "routes/__main.tsx"
    );
    expect(shell).toBeDefined();
    expect(collectPaths(shell?.children ?? [])).not.toContain("fei");

    // The file the config points at is the component that shows the page.
    const Page = routeModules[feiEntries[0].file ?? ""];
    expect(Page).toBeDefined();
    const view = render(<Page />);
    expect(view.getByRole("heading", { level: 1, name: "Fei" })).toBeVisible();
  });

  it("Fei page: titles the document Fei", () => {
    expect(meta({} as Parameters<typeof meta>[0])).toEqual([{ title: "Fei" }]);
  });
});
