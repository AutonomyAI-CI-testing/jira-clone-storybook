import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { todoIssuesMock1 } from "@domain/issue/issue.mock";
import { projectMock1 } from "@domain/project/project.mock";
import { userMock1 } from "@domain/user/user.mock";
import { UserContextProvider } from "@app/store/user.store";
import { ProjectContextProvider } from "@app/ui/main/project/project.store";
import { IssuePanel } from "./issue-panel.view";

const renderIssuePanel = (): void => {
  const RoutesStub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <UserContextProvider user={userMock1}>
          <ProjectContextProvider project={projectMock1}>
            <IssuePanel issue={todoIssuesMock1[0]} />
          </ProjectContextProvider>
        </UserContextProvider>
      ),
    },
  ]);

  render(<RoutesStub />);
};

// `Dialog.Content` renders inside `Dialog.Overlay` (see components/dialog/dialog.tsx),
// so the blurred backdrop is the dialog's parent element.
const overlay = (): HTMLElement => {
  const element = screen.getByRole("dialog").parentElement;
  if (!element) throw new Error("Issue panel overlay was not rendered");
  return element;
};

const classList = (element: HTMLElement): string[] =>
  element.className.split(/\s+/);

describe("IssuePanel", () => {
  it("keeps the panel and its backdrop un-faded while it is open", () => {
    renderIssuePanel();

    expect(classList(screen.getByRole("dialog"))).not.toContain("opacity-0");
    expect(classList(overlay())).not.toContain("opacity-0");
  });

  it("fades the backdrop out together with the panel when Escape closes it", async () => {
    renderIssuePanel();
    expect(classList(overlay())).not.toContain("opacity-0");

    await userEvent.keyboard("{Escape}");

    expect(classList(overlay())).toContain("opacity-0");
    expect(classList(screen.getByRole("dialog"))).toContain("opacity-0");
  });
});
