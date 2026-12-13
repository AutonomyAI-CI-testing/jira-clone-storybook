import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import "@testing-library/jest-dom/vitest";

import routes from "@app/routes";
import FeiRoute from "@app/routes/fei";
import { FeiView } from "@app/ui/fei/fei.view";

/**
 * The page the request fixes: a white page, "Fei" in the centre in large red
 * type, and nothing else.
 */
const expectFeiPage = (container: HTMLElement) => {
  const page = container.firstElementChild as HTMLElement;

  // One full-height flex box, so its only child sits in the centre.
  expect(page).toHaveClass("flex", "h-full", "items-center", "justify-center");
  expect(page).toHaveClass("bg-white");

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.tagName).toBe("H1");
  // The red is the repo's own --Red800 (#ae2a19, the light theme's danger
  // colour), written as a literal because this page keeps a fixed white
  // background whatever theme is active, so it cannot follow a theme token.
  expect(heading).toHaveClass("font-primary-black", "text-5xl", "text-[#ae2a19]");
  expect(heading.textContent).toBe("Fei");

  // No extra text, no decorations: the page holds the heading and nothing else.
  expect(container.textContent).toBe("Fei");
  expect(page.children).toHaveLength(1);
  expect(page.querySelectorAll("*")).toHaveLength(1);
};

describe("Fei page", () => {
  it("renders only Fei, centred on a white page", () => {
    const { container } = render(<FeiView />);

    expectFeiPage(container);
  });

  it("renders the same page through the route module", () => {
    const { container } = render(<FeiRoute />);

    expectFeiPage(container);
  });

  it("is registered at /fei, outside the app layout, and its module renders it", async () => {
    const feiRoute = routes.find((entry) => entry.path === "fei");

    expect(feiRoute?.file).toBe("routes/fei.tsx");
    // A top-level route: the page carries no app chrome.
    expect(feiRoute?.children ?? []).toHaveLength(0);

    // Load the module the route config names, so the registered file has to be
    // the one that renders the page.
    const routeModules = import.meta.glob<{
      default: () => React.ReactElement;
    }>("../../routes/*.tsx");
    const loadRoute = routeModules[`../../${feiRoute?.file}`];
    expect(loadRoute).toBeTypeOf("function");

    const RegisteredFeiRoute = (await loadRoute()).default;
    const { container } = render(<RegisteredFeiRoute />);

    expectFeiPage(container);
  });

  it("keeps the routes it was added beside registered", () => {
    expect(routes.find((entry) => entry.path === "login")?.file).toBe(
      "routes/login.tsx"
    );
    expect(routes.find((entry) => entry.path === "*")?.file).toBe(
      "routes/404.tsx"
    );

    const mainLayout = routes.find(
      (entry) => entry.file === "routes/__main.tsx"
    );
    expect(
      mainLayout?.children?.map((child) => [child.path, child.file])
    ).toEqual([
      ["projects", "routes/__main/projects.tsx"],
      ["projects/:projectId", "routes/__main/projects.$projectId.tsx"],
    ]);
  });
});
