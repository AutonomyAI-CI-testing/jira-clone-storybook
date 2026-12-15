import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import routes from "@app/routes";
import FeiRoute, { meta } from "@app/routes/fei";

afterEach(cleanup);

describe("Fei page", () => {
  it("shows only the word Fei, centred in large red text on a white background", () => {
    const { container } = render(<FeiRoute />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Fei");
    // nothing else is rendered on the page: no other text, no decorations
    expect(container.textContent).toBe("Fei");
    expect(container.querySelectorAll("*")).toHaveLength(2);

    const page = container.firstElementChild as HTMLElement;
    const pageClasses = page.className.split(/\s+/);
    // white background, filling the page and centring its content
    expect(pageClasses).toContain("bg-white");
    expect(pageClasses).toContain("h-full");
    expect(pageClasses).toContain("flex");
    expect(pageClasses).toContain("items-center");
    expect(pageClasses).toContain("justify-center");

    const headingClasses = heading.className.split(/\s+/);
    expect(headingClasses).toContain("text-5xl");
    expect(headingClasses).toContain("text-[#ca3521]");
  });

  it("is the page registered at /fei and titled Fei", () => {
    const fei = routes.find((entry) => entry.path === "fei");
    expect(fei?.file).toBe("routes/fei.tsx");

    expect(meta({} as Parameters<typeof meta>[0])).toEqual([{ title: "Fei" }]);
  });
});
