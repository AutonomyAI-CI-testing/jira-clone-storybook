// The project's vitest environment is jsdom, which is not installed, so this
// file renders with react-dom/server in the node environment instead.
// @vitest-environment node
import type { ComponentType } from "react";
import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createRoutesStub } from "react-router";
import type { RouteConfigEntry } from "@react-router/dev/routes";
import routeConfig from "../routes";
import FeiRoute, { meta } from "./fei";

const routeModules = import.meta.glob<{ default: ComponentType }>(
  "/src/app/routes/**/*.tsx"
);

type RenderedElement = {
  tag: string;
  classes: string[];
  text: string;
};

function renderedElements(markup: string): RenderedElement[] {
  return [...markup.matchAll(/<([a-z0-9]+)([^>]*)>([^<]*)/g)].map(
    ([, tag, attributes, text]) => ({
      tag,
      classes: (attributes.match(/class="([^"]*)"/)?.[1] ?? "")
        .split(" ")
        .filter(Boolean),
      text,
    })
  );
}

function elementByTag(markup: string, tag: string) {
  const element = renderedElements(markup).find(
    (candidate) => candidate.tag === tag
  );
  expect(element, `the page renders no <${tag}>`).toBeDefined();
  return element as RenderedElement;
}

function textOf(markup: string) {
  return markup.replace(/<[^>]*>/g, "");
}

function flatten(entries: RouteConfigEntry[]): RouteConfigEntry[] {
  return entries.flatMap((entry) => [entry, ...flatten(entry.children ?? [])]);
}

const pageMarkup = () => renderToStaticMarkup(<FeiRoute />);

describe("Fei page", () => {
  test("shows the word Fei and nothing else", () => {
    const markup = pageMarkup();

    expect(textOf(markup)).toBe("Fei");
    expect(
      renderedElements(markup).filter(({ tag }) => tag === "main")
    ).toHaveLength(1);
    expect(markup).not.toMatch(/<(img|svg|picture|video|canvas)\b/);
  });

  test("paints the page white", () => {
    expect(elementByTag(pageMarkup(), "main").classes).toContain("bg-white");
  });

  test("centres Fei in the page", () => {
    expect(elementByTag(pageMarkup(), "main").classes).toEqual(
      expect.arrayContaining([
        "flex",
        "h-full",
        "items-center",
        "justify-center",
      ])
    );
  });

  test("sets Fei in large red type", () => {
    const heading = elementByTag(pageMarkup(), "h1");

    expect(heading.text).toBe("Fei");
    expect(heading.classes).toEqual(
      expect.arrayContaining(["text-5xl", "text-font-danger"])
    );
    expect(heading.classes).not.toContain("text-black");
  });

  test("titles the page Fei", () => {
    expect(meta({} as never)).toEqual([{ title: "Fei" }]);
  });

  test("serves the page at /fei", async () => {
    const routeEntries = await routeConfig;
    const feiRoute = routeEntries.find((entry) => entry.path === "fei");

    expect(feiRoute).toBeDefined();
    expect(feiRoute?.file).toBe("routes/fei.tsx");

    const load = routeModules[`/src/app/${feiRoute?.file}`];
    expect(typeof load).toBe("function");

    const { default: FeiPage } = await load();
    const Stub = createRoutesStub([
      { path: feiRoute?.path, Component: FeiPage },
    ]);

    const markup = renderToStaticMarkup(<Stub initialEntries={["/fei"]} />);

    expect(textOf(markup)).toBe("Fei");
  });

  test("keeps the rest of the app routes registered", async () => {
    const files = flatten(await routeConfig).map((entry) => entry.file);

    expect(files).toEqual(
      expect.arrayContaining([
        "routes/index.tsx",
        "routes/login.tsx",
        "routes/__main.tsx",
        "routes/404.tsx",
      ])
    );
  });
});
