// @vitest-environment node
import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  StaticRouterProvider,
  createStaticHandler,
  createStaticRouter,
} from "react-router";
import type { RouteObject, StaticHandlerContext } from "react-router";
import type { RouteConfigEntry } from "@react-router/dev/routes";
import { describe, expect, test } from "vitest";
import routeConfig from "../routes";
import FeiRoute, { meta } from "./fei";

type RouteModule = { default: ComponentType };

/**
 * The route files this test resolves to their real module. Any other file in the
 * route config renders a stub, so a URL answered by one of them is visible.
 */
const modulesByFile: Record<string, RouteModule> = {
  "routes/fei.tsx": { default: FeiRoute },
};

/** Stand-in for a route file this test does not resolve; it must never serve /fei. */
function UnresolvedRoute({ file }: { file: string }) {
  return <div data-route-stub={file} />;
}

function toRouteObjects(entries: readonly RouteConfigEntry[]): RouteObject[] {
  return entries.map((entry) => {
    const module = modulesByFile[entry.file];
    return {
      path: entry.path,
      index: entry.index,
      file: entry.file,
      Component:
        module?.default ?? (() => <UnresolvedRoute file={entry.file} />),
      children: entry.children ? toRouteObjects(entry.children) : undefined,
    } as RouteObject;
  });
}

/** Server-renders the URL through the app's own route config. */
async function renderUrl(url: string) {
  const routes = toRouteObjects(routeConfig);
  const context = (await createStaticHandler(routes).query(
    new Request(url)
  )) as StaticHandlerContext;
  const router = createStaticRouter(routes, context);

  return {
    // hydrate={false}: the page's own markup, without React Router's hydration script.
    html: renderToStaticMarkup(
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    ),
    matchedFiles: context.matches.map(
      (match) => (match.route as { file?: string }).file
    ),
  };
}

describe("Fei route", () => {
  test("shows only Fei, centered on a white page in large red type", async () => {
    const { html, matchedFiles } = await renderUrl("http://localhost/fei");

    // The route config's own `fei` entry answers the URL: the app-shell layout
    // and the 404 splat are not allowed to serve it.
    expect(matchedFiles).toEqual(["routes/fei.tsx"]);

    // Nothing but the word Fei, centered, in large red type on a white page.
    expect(html).toBe(
      '<main class="flex h-full items-center justify-center bg-white">' +
        '<h1 class="text-center font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>' +
        "</main>"
    );
  });

  test("titles the page Fei", () => {
    expect(meta({} as never)).toEqual([{ title: "Fei" }]);
  });
});
