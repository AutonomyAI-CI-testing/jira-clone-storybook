import { describe, expect, it } from "vitest";
import type { RouteConfigEntry } from "@react-router/dev/routes";
import routes from "@app/routes";

const APP_SHELL_LAYOUT_FILE = "routes/__main.tsx";

const findEntry = (
  matches: (entry: RouteConfigEntry) => boolean,
  description: string
): RouteConfigEntry => {
  const entry = routes.find(matches);
  if (!entry) throw new Error(`No route entry ${description} is registered.`);
  return entry;
};

const collectPaths = (entry: RouteConfigEntry): string[] => [
  ...(entry.path ? [entry.path] : []),
  ...(entry.children ?? []).flatMap(collectPaths),
];

describe("routes config", () => {
  it("registers the Plan fei page at /plan-fei, outside the app shell layout", () => {
    const planFei = findEntry((entry) => entry.path === "plan-fei", 'at "/plan-fei"');
    expect(planFei.file).toBe("routes/plan-fei.tsx");

    // Not nested in `routes/__main.tsx`, which is what renders the header and
    // the sidebar and redirects a signed-out visitor: the page stands alone.
    const appShell = findEntry(
      (entry) => entry.file === APP_SHELL_LAYOUT_FILE,
      `for "${APP_SHELL_LAYOUT_FILE}"`
    );
    expect(collectPaths(appShell)).not.toContain("plan-fei");
  });
});
