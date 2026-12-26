import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, describe, expect, test } from "vitest";

import FeiRoute, { meta } from "@app/routes/fei";
import routes from "@app/routes";

const routeModules = import.meta.glob<{ default: ComponentType }>(
  "../app/routes/**/*.tsx"
);

type RouteEntry = {
  path?: string;
  file: string;
  index?: boolean;
  children?: RouteEntry[];
};

const topLevelRoutes = routes as RouteEntry[];

function flatten(entries: RouteEntry[]): RouteEntry[] {
  return entries.flatMap((entry) => [entry, ...flatten(entry.children ?? [])]);
}

afterEach(cleanup);

describe("Fei page", () => {
  test("renders only the word Fei, centred in large red type on a white page", () => {
    render(<FeiRoute />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(/^Fei$/);

    const page = heading.parentElement;
    expect(page).not.toBeNull();
    expect(page).toHaveClass(
      "bg-white",
      "flex",
      "h-full",
      "items-center",
      "justify-center"
    );
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-5xl",
      "text-[#e34935]"
    );

    // Nothing but the word itself: no extra copy, no decorations, no app chrome.
    expect(page).toHaveTextContent(/^Fei$/);
    expect(page?.children).toHaveLength(1);
    expect(
      page?.querySelector("header, nav, aside, footer, img, svg, button, a")
    ).toBeNull();
  });

  test("titles the Fei page with just Fei", () => {
    const descriptors = meta({} as Parameters<typeof meta>[0]);

    expect(descriptors).toEqual([{ title: "Fei" }]);
  });

  test("keeps every other route registered", () => {
    const registeredFiles = flatten(topLevelRoutes).map((entry) => entry.file);

    expect(registeredFiles).toEqual(
      expect.arrayContaining([
        "routes/index.tsx",
        "routes/login.tsx",
        "routes/action/logout.tsx",
        "routes/action/set-theme.tsx",
        "routes/__main.tsx",
        "routes/__main/projects.tsx",
        "routes/__main/projects/new.tsx",
        "routes/__main/projects.$projectId.tsx",
        "routes/__main/projects.$projectId/analytics.tsx",
        "routes/__main/projects.$projectId/board.tsx",
        "routes/__main/projects.$projectId/board/issue/new.tsx",
        "routes/__main/projects.$projectId/board/issue/$issueId.tsx",
        "routes/__main/projects.$projectId/server-error.tsx",
        "routes/__main/projects.$projectId/$.tsx",
        "routes/404.tsx",
      ])
    );
  });

  test("serves the Fei page at /fei outside the main app layout", async () => {
    const feiRoute = topLevelRoutes.find((entry) => entry.path === "fei");

    expect(feiRoute).toBeDefined();
    expect(feiRoute?.file).toBe("routes/fei.tsx");
    expect(feiRoute?.children).toBeUndefined();

    const mainLayout = topLevelRoutes.find(
      (entry) => entry.file === "routes/__main.tsx"
    );
    expect(mainLayout).toBeDefined();
    expect(flatten(mainLayout?.children ?? [])).not.toContainEqual(
      expect.objectContaining({ file: "routes/fei.tsx" })
    );

    // The registered file is the module that actually renders the page.
    const loadRouteModule = routeModules[`../app/${feiRoute?.file}`];
    expect(loadRouteModule).toBeDefined();

    const { default: RegisteredFeiPage } = await loadRouteModule();
    render(<RegisteredFeiPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /^Fei$/
    );
  });
});
