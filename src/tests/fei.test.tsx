import type { ComponentType } from "react";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import appRoutes from "@app/routes";
import FeiRoute, { meta } from "@app/routes/fei";

type AppRouteEntry = {
  path?: string;
  file?: string;
  children?: AppRouteEntry[];
};

const routeEntries = appRoutes as unknown as AppRouteEntry[];

// Every route module the route config can name, keyed the way the config names it.
const routeModules = import.meta.glob<{ default: ComponentType }>(
  "../app/routes/**/*.tsx"
);

const findTopLevelRoute = (path: string) =>
  routeEntries.find((entry) => entry.path === path);

describe("/fei page", () => {
  it("shows nothing but a centred Fei heading on a white page, in large red text", () => {
    const { container } = render(<FeiRoute />);

    // "Show only Fei": the word is the whole content of the page.
    expect(container.textContent).toBe("Fei");

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Fei");

    const page = container.firstElementChild as HTMLElement;
    // White background, on a canvas that fills the page.
    expect(page.classList.contains("bg-white")).toBe(true);
    expect(page.classList.contains("h-full")).toBe(true);
    // Red font, inherited by the heading. This is the theme-stable red token,
    // so the word stays red on the white canvas in every theme.
    expect(page.classList.contains("text-icon-danger")).toBe(true);
    // Centred: a grid that places its one item in the middle of the page.
    expect(page.classList.contains("grid")).toBe(true);
    expect(page.classList.contains("place-items-center")).toBe(true);
    // No decoration, no other content, beside the heading.
    expect(page.children).toHaveLength(1);

    // Large font, in the heaviest weight of the app's type family.
    expect(heading.classList.contains("text-5xl")).toBe(true);
    expect(heading.classList.contains("font-primary-black")).toBe(true);
  });

  it("serves /fei from the module the route config names, without the app layout around it", async () => {
    const entry = findTopLevelRoute("fei");

    expect(entry).toBeDefined();
    expect(entry?.file).toBe("routes/fei.tsx");

    // /fei is a sibling of the __main layout, never one of its children, so the page
    // gets no header from the app shell.
    const routesInsideLayouts = routeEntries.flatMap(
      (route) => route.children ?? []
    );
    expect(routesInsideLayouts.some((child) => child.path === "fei")).toBe(
      false
    );

    // The file the config names has to be a real module exporting the page.
    const loadFeiPage = entry?.file
      ? routeModules[`../app/${entry.file}`]
      : undefined;
    expect(typeof loadFeiPage).toBe("function");

    const { default: FeiPage } = await loadFeiPage!();

    // And the path the config gives it is the one that renders the page.
    const router = createMemoryRouter(
      [{ path: entry?.path, Component: FeiPage }],
      {
        initialEntries: ["/fei"],
      }
    );
    const { container } = render(<RouterProvider router={router} />);

    expect(container.textContent).toBe("Fei");
    expect(screen.getByRole("heading", { level: 1, name: "Fei" })).toBeTruthy();
  });

  it("titles the page Fei", () => {
    const metaArgs = {} as unknown as Parameters<typeof meta>[0];

    expect(meta(metaArgs)).toEqual([{ title: "Fei" }]);
  });
});
