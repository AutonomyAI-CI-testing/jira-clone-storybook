import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import * as routeModule from "./plan-fei";
import PlanFeiRoute, { meta } from "./plan-fei";
import routeConfig from "../routes";

interface RouteEntry {
  file?: string;
  path?: string;
  index?: boolean;
  children?: RouteEntry[];
}

interface MetaTag {
  title?: string;
  name?: string;
  property?: string;
  content?: string;
}

const entries = routeConfig as unknown as RouteEntry[];

describe("plan-fei route", () => {
  it("renders the Plan fei page", () => {
    render(<PlanFeiRoute />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Plan fei"
    );
    expect(document.querySelector("img")?.getAttribute("src")).toBe(
      "/images/plan-fei.png"
    );
  });

  it("advertises the page with its own title, description and social image", () => {
    const tags = (meta as unknown as () => MetaTag[])();

    expect(tags[0]).toEqual({ title: "Jira clone - Plan fei" });
    expect(
      Object.fromEntries(
        tags
          .slice(1)
          .map((tag) => [tag.name ?? tag.property, tag.content] as const)
      )
    ).toEqual({
      charset: "utf-8",
      viewport: "width=device-width,initial-scale=1",
      title: "Jira clone - Plan fei",
      description: "Plan fei.",
      "twitter:card": "summary_large_image",
      "twitter:site": "https://jira-clone.fly.dev/plan-fei",
      "twitter:domain": "jira-clone.fly.dev",
      "twitter:title": "Jira clone - Plan fei",
      "twitter:description": "Plan fei.",
      "twitter:image": "https://jira-clone.fly.dev/images/plan-fei.png",
      "twitter:image:alt": "Jira clone - Plan fei",
      "twitter:creator": "@Jack_DanielSG",
      "twitter:creator:id": "Jack_DanielSG",
      "og:url": "https://jira-clone.fly.dev/plan-fei",
      "og:type": "website",
      "og:site_name": "Jira clone - Plan fei",
      "og:title": "Jira clone - Plan fei",
      "og:description": "Plan fei.",
      "og:image": "https://jira-clone.fly.dev/images/plan-fei.png",
    });
  });

  it("is mounted as a public top-level route, outside the signed-in layout", () => {
    const planFei = entries.find((entry) => entry.path === "plan-fei");

    expect(planFei?.file).toBe("routes/plan-fei.tsx");
    expect(planFei?.index).toBeUndefined();

    const layoutChildren = entries.flatMap((entry) => entry.children ?? []);
    expect(layoutChildren.some((child) => child.path === "plan-fei")).toBe(
      false
    );
    expect(
      layoutChildren.some((child) => child.file === "routes/plan-fei.tsx")
    ).toBe(false);

    // A public page carries no loader, so nothing can redirect it to /login.
    expect("loader" in routeModule).toBe(false);
  });
});
