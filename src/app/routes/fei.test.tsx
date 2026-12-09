// @vitest-environment node
import type { RouteConfigEntry } from "@react-router/dev/routes";
import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { MetaFunction } from "react-router";
import { describe, expect, it } from "vitest";

import routeConfig from "../routes";
import FeiPage, { meta } from "./fei";

/**
 * The Fei page is a static route, so the component's own markup is the whole
 * page the browser receives.
 */
const feiPageMarkup = renderToStaticMarkup(<FeiPage />);

/** Every route module in this folder, loaded on demand by the file path routes.ts names. */
const routeModules = import.meta.glob<{ default: ComponentType }>("./*.tsx");

/** The [path, file] of every registered route, layouts and nested children included. */
function registeredRoutes(entries: RouteConfigEntry[]): Array<[string, string]> {
  return entries.flatMap((entry) => [
    [entry.path ?? "", entry.file] as [string, string],
    ...registeredRoutes(entry.children ?? []),
  ]);
}

function feiRoute(): RouteConfigEntry {
  const entry = routeConfig.find((candidate) => candidate.path === "fei");
  if (!entry) throw new Error('no route is registered at path "fei"');
  return entry;
}

function feiRouteModulePath(entry: RouteConfigEntry): string {
  if (!entry.file) throw new Error('the route at path "fei" names no module file');
  return `./${entry.file.replace(/^routes\//, "")}`;
}

function classesOf(tag: "main" | "h1"): string[] {
  const match = feiPageMarkup.match(new RegExp(`<${tag}[^>]*class="([^"]*)"`));
  if (!match) throw new Error(`the Fei page renders no <${tag}> with a class attribute`);
  return match[1].split(" ");
}

describe("Fei page", () => {
  it("shows only the word Fei on the page", () => {
    expect(feiPageMarkup).toMatch(/^<main[^>]*><h1[^>]*>Fei<\/h1><\/main>$/);
  });

  it("centres Fei on a white background", () => {
    expect(classesOf("main")).toEqual(
      expect.arrayContaining(["flex", "h-full", "items-center", "justify-center", "bg-white"])
    );
    expect(classesOf("main")).toHaveLength(5);
  });

  it("sets Fei in large red type", () => {
    expect(classesOf("h1")).toEqual(
      expect.arrayContaining(["font-primary-black", "text-6xl", "text-font-danger"])
    );
    expect(classesOf("h1")).toHaveLength(3);
  });

  it("titles the page Fei", () => {
    expect(meta({} as unknown as Parameters<MetaFunction>[0])).toEqual([{ title: "Fei" }]);
  });

  it("serves the Fei page at /fei", async () => {
    const entry = feiRoute();
    expect(entry).toEqual(expect.objectContaining({ path: "fei", file: "routes/fei.tsx" }));

    // A top-level route, not one nested in the app layout, so no chrome renders with it.
    expect(routeConfig).toContain(entry);

    const load = routeModules[feiRouteModulePath(entry)];
    expect(load).toBeTypeOf("function");
    const Registered = (await load()).default;
    expect(renderToStaticMarkup(<Registered />)).toBe(feiPageMarkup);
  });

  it("keeps every route that was registered before it", () => {
    expect(registeredRoutes(routeConfig)).toEqual(
      expect.arrayContaining([
        ["", "routes/index.tsx"],
        ["login", "routes/login.tsx"],
        ["action/logout", "routes/action/logout.tsx"],
        ["action/set-theme", "routes/action/set-theme.tsx"],
        ["", "routes/__main.tsx"],
        ["projects", "routes/__main/projects.tsx"],
        ["new", "routes/__main/projects/new.tsx"],
        ["projects/:projectId", "routes/__main/projects.$projectId.tsx"],
        ["analytics", "routes/__main/projects.$projectId/analytics.tsx"],
        ["board", "routes/__main/projects.$projectId/board.tsx"],
        ["issue/new", "routes/__main/projects.$projectId/board/issue/new.tsx"],
        ["issue/:issueId", "routes/__main/projects.$projectId/board/issue/$issueId.tsx"],
        ["server-error", "routes/__main/projects.$projectId/server-error.tsx"],
        ["*", "routes/__main/projects.$projectId/$.tsx"],
        ["*", "routes/404.tsx"],
      ])
    );
  });
});
