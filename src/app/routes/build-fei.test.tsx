import type { RouteConfigEntry } from "@react-router/dev/routes";
import { render, screen } from "@testing-library/react";
import type { MetaFunction } from "react-router";
import { describe, expect, it } from "vitest";
import routes from "../routes";
import BuildFeiRoute, { meta } from "./build-fei";

const routeConfig = routes as RouteConfigEntry[];

const collectEntries = (entries: RouteConfigEntry[]): RouteConfigEntry[] =>
  entries.flatMap((entry) => [entry, ...collectEntries(entry.children ?? [])]);

describe("build-fei route", () => {
  it("serves the Build Fei page at /build-fei, outside the authenticated layout", () => {
    const matches = collectEntries(routeConfig).filter(
      (entry) => entry.path === "build-fei"
    );

    expect(matches).toHaveLength(1);
    expect(matches[0].file).toBe("routes/build-fei.tsx");
    // a top-level entry: no header, nav or session redirect is wrapped around it
    expect(routeConfig.includes(matches[0])).toBe(true);

    render(<BuildFeiRoute />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Build Fei" })
    ).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("src")).toBe(
      "/images/fei-wizard.png"
    );
  });

  it("titles the page 'Jira clone - Build Fei'", () => {
    const tags = meta({} as Parameters<MetaFunction>[0]);

    expect(tags).toContainEqual({ title: "Jira clone - Build Fei" });
  });

  it("keeps the catch-all 404 route after it", () => {
    const catchAll = routeConfig.findIndex((entry) => entry.path === "*");

    expect(catchAll).toBeGreaterThan(-1);
    expect(routeConfig[catchAll].file).toBe("routes/404.tsx");
    expect(
      routeConfig.findIndex((entry) => entry.path === "build-fei")
    ).toBeLessThan(catchAll);
  });
});
