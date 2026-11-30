import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { userMock1 } from "@domain/user/user.mock";
import { projectMock1 } from "@domain/project/project.mock";
import { UserContextProvider } from "@app/store/user.store";
import { ProjectContextProvider } from "@app/ui/main/project/project.store";
import { IssuePanel } from "./issue-panel.view";

// The new-issue panel takes the column it opens in from the URL's ?category=,
// so the address bar is the input under test. Everything else is the panel's
// real render path: the router hooks it calls, the user store, and the project
// store SelectStatus reads the columns from.
const renderNewIssuePanel = (search: string) => {
  cleanup();

  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <UserContextProvider user={userMock1}>
          <ProjectContextProvider project={projectMock1}>
            <IssuePanel />
          </ProjectContextProvider>
        </UserContextProvider>
      ),
    },
  ]);

  render(<Stub initialEntries={[`/${search}`]} />);

  return screen.getByRole("combobox", { name: "Open status select" });
};

describe("IssuePanel opens on the column named by ?category=", () => {
  it("falls back to the To do column when the URL's ?category= is not a column", () => {
    expect(renderNewIssuePanel("?category=BOGUS").textContent).toBe("To do");
    expect(renderNewIssuePanel("?category=").textContent).toBe("To do");
    expect(renderNewIssuePanel("").textContent).toBe("To do");
  });

  it("opens on the Done column when the URL names it", () => {
    expect(renderNewIssuePanel("?category=DONE").textContent).toBe("Done");
  });

  it("opens on the In progress column when the URL names it", () => {
    expect(renderNewIssuePanel("?category=IN_PROGRESS").textContent).toBe(
      "In progress"
    );
  });
});
