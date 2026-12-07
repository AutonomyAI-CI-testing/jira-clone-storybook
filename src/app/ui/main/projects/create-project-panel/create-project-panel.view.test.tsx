import { beforeAll, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { projectMock1 } from "@domain/project/project.mock";
import { usersMock } from "@domain/user/user.mock";
import { UserContextProvider } from "@app/store/user.store";
import { CreateProjectPanelView } from "./create-project-panel.view";

// jsdom implements no ResizeObserver, which the panel's Radix checkboxes measure themselves with.
class ResizeObserverStub implements ResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

beforeAll(() => {
  globalThis.ResizeObserver = ResizeObserverStub;
});

const renderCreateProjectPanel = (): void => {
  const RoutesStub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <UserContextProvider user={usersMock[0]}>
          <CreateProjectPanelView project={projectMock1} users={usersMock} />
        </UserContextProvider>
      ),
    },
  ]);

  render(<RoutesStub />);
};

const overlay = (): HTMLElement => {
  const element = document.getElementById("project-panel-overlay");
  if (!element)
    throw new Error("Create project panel overlay was not rendered");
  return element;
};

const classList = (element: HTMLElement): string[] =>
  element.className.split(/\s+/);

describe("CreateProjectPanelView", () => {
  it("keeps the panel and its backdrop un-faded while it is open", () => {
    renderCreateProjectPanel();

    expect(classList(screen.getByRole("dialog"))).not.toContain("opacity-0");
    expect(classList(overlay())).not.toContain("opacity-0");
  });

  it("fades the backdrop out together with the panel when Escape closes it", async () => {
    renderCreateProjectPanel();
    expect(classList(overlay())).not.toContain("opacity-0");

    await userEvent.keyboard("{Escape}");

    expect(classList(overlay())).toContain("opacity-0");
    expect(classList(screen.getByRole("dialog"))).toContain("opacity-0");
  });
});
