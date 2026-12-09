import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeAll, describe, expect, it } from "vitest";
import { userMock1 } from "@domain/user/user.mock";
import { withMainContext } from "@app/stories/utils";
import { MainLayout } from "./main.layout";

beforeAll(() => {
  // jsdom does not implement matchMedia, which the theme provider reads on mount.
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: query === "(prefers-color-scheme: light)",
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
});

const renderLayoutAt = (path: string) => {
  const Stub = createRoutesStub([
    {
      path,
      Component: () => withMainContext(() => <MainLayout user={userMock1} />),
    },
  ]);

  return render(<Stub initialEntries={[path]} />);
};

describe("MainLayout", () => {
  it("hides the app header on the standalone /projects screen", () => {
    const { container } = renderLayoutAt("/projects");

    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByText("Jira Clone")).toBeNull();
    expect(container.querySelector("header")).toBeNull();
  });

  it("keeps the app header on every other page", () => {
    renderLayoutAt("/projects/jira-clone/board");

    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByText("Jira Clone")).toBeTruthy();
  });
});
