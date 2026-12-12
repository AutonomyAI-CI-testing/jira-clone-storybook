// @vitest-environment node
//
// The page is rendered through React Router's server renderer instead of a DOM:
// this repo's vitest config asks for jsdom, but jsdom is not installed here, so a
// DOM test cannot run. Rendering the real route config still drives the whole
// path — config, module lookup, loaders and component — and gives the markup a
// person would be served.

import type { RouteConfigEntry } from "@react-router/dev/routes";
import { renderToStaticMarkup } from "react-dom/server";
import type { MetaFunction } from "react-router";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
  type RouteObject,
} from "react-router";
import { describe, expect, test } from "vitest";
import routeConfig from "../app/routes";
import { meta as feiMeta } from "../app/routes/fei";

interface RouteModule {
  default: React.ComponentType;
  meta?: MetaFunction;
  loader?: RouteObject["loader"];
  action?: RouteObject["action"];
}

/**
 * The real route modules, resolved by the `file` the route config declares, so a
 * config entry pointing at a module that does not exist fails the test.
 */
const routeModules = import.meta.glob<RouteModule>("../app/routes/**/*.tsx");

const entries: RouteConfigEntry[] = routeConfig;

const flatten = (
  children: RouteConfigEntry[] | undefined
): RouteConfigEntry[] =>
  (children ?? []).flatMap((child) => [child, ...flatten(child.children)]);

function toRouteObject(entry: RouteConfigEntry): RouteObject {
  const loadModule = routeModules[`../app/${entry.file}`];

  if (!loadModule) {
    throw new Error(
      `The route config points at a module that does not exist: ${entry.file}`
    );
  }

  const lazy = async () => {
    const routeModule = await loadModule();
    return {
      Component: routeModule.default,
      meta: routeModule.meta,
      loader: routeModule.loader,
      action: routeModule.action,
    };
  };

  return entry.index
    ? { index: true, lazy }
    : { path: entry.path, children: entry.children?.map(toRouteObject), lazy };
}

/** The class tokens of the first `<tag>` the page rendered, order-insensitively. */
function classTokens(markup: string, tag: "div" | "h1"): string[] {
  const match = markup.match(new RegExp(`<${tag} class="([^"]*)"`));

  if (!match) {
    throw new Error(`The page rendered no <${tag} class="…">: ${markup}`);
  }

  return match[1].split(/\s+/).filter(Boolean).sort();
}

/** Renders whatever the app serves for `url`, running the routes' real loaders. */
async function renderPage(url: string): Promise<string> {
  const handler = createStaticHandler(entries.map(toRouteObject));
  const context = await handler.query(new Request(url));

  if (context instanceof Response) {
    throw new Error(
      `GET ${url} did not render a page but responded ${context.status} (${context.headers.get("location") ?? "no location"})`
    );
  }

  const router = createStaticRouter(handler.dataRoutes, context);

  return renderToStaticMarkup(
    <StaticRouterProvider router={router} context={context} hydrate={false} />
  );
}

describe("fei page", () => {
  test("fei route · /fei shows only Fei, centered on a plain white page", async () => {
    const markup = await renderPage("http://localhost/fei");

    // The page carries the word "Fei" and nothing else: no extra text, no chrome.
    expect(markup.replace(/<[^>]*>/g, "")).toBe("Fei");
    expect(markup).toContain(">Fei</h1>");
    expect(markup).not.toContain("<header");
    expect(markup).not.toContain("<nav");
    expect(markup).not.toContain("<aside");

    // Centered on a white page, in a large red font.
    expect(classTokens(markup, "div")).toEqual([
      "bg-white",
      "flex",
      "h-full",
      "items-center",
      "justify-center",
    ]);
    expect(classTokens(markup, "h1")).toEqual([
      "font-primary-black",
      "text-5xl",
      "text-[color:var(--Red700)]",
    ]);
  });

  test("fei route · is a top-level route that renders routes/fei.tsx outside the app layout", () => {
    const feiEntries = entries.filter((entry) => entry.path === "fei");

    expect(feiEntries).toHaveLength(1);
    expect(feiEntries[0].file).toBe("routes/fei.tsx");

    // The app's layout guards its pages with a login redirect and adds the header
    // and sidebar; /fei is a standalone page and must stay outside it.
    const mainLayout = entries.find(
      (entry) => entry.file === "routes/__main.tsx"
    );

    expect(mainLayout).toBeDefined();
    expect(
      flatten(mainLayout!.children).filter((entry) => entry.path === "fei")
    ).toHaveLength(0);
  });

  test("fei route · titles the page Fei", () => {
    const args = {} as Parameters<MetaFunction>[0];

    expect(feiMeta(args)).toEqual([{ title: "Fei" }]);
  });
});
