import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PlanFeiRoute, { meta } from "@app/routes/plan-fei";

describe("the /plan-fei route module", () => {
  it("renders the Plan fei page the route points at", () => {
    render(<PlanFeiRoute />);

    const title = screen.getByRole("heading", { level: 1 });
    expect(title.textContent).toBe("Plan fei");
    expect(screen.getByRole("img").getAttribute("src")).toBe(
      "/images/wizard-robot.png"
    );
  });

  it("titles the page", () => {
    const descriptors = meta({} as Parameters<typeof meta>[0]) ?? [];

    expect(descriptors.filter((descriptor) => "title" in descriptor)).toEqual([
      { title: "Jira clone - Plan fei" },
    ]);
  });
});
