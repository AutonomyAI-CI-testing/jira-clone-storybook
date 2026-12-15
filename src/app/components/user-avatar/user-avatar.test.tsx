import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { commentMock1 } from "@domain/comment/comment.mock";
import { todoIssuesMock1 } from "@domain/issue/issue.mock";
import { projectMock1 } from "@domain/project/project.mock";
import { userMock1, usersMock } from "@domain/user/user.mock";
import { withRemixStub } from "@app/stories/utils";
import { UserContextProvider } from "@app/store/user.store";
import { ProjectContextProvider } from "@app/ui/main/project/project.store";
import { LoginView } from "@app/ui/login/login.view";
import { UserProfile } from "@app/ui/main/header/user-profile";
import { UserAvatarList } from "@app/ui/main/project/board/avatar-list";
import { IssuePanel } from "@app/ui/main/project/board/issue-panel/issue-panel.view";
import { CreateProjectPanelView } from "@app/ui/main/projects/create-project-panel/create-project-panel.view";
import { SelectAsignee } from "@app/ui/main/project/board/issue-panel/select-asignee";
import { ViewComment } from "@app/ui/main/project/board/issue-panel/comment/view-comment";
import { UserAvatar } from "./user-avatar";

beforeAll(() => {
  // jsdom ships no ResizeObserver, which Radix's popper based popovers measure with.
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    }
  );
  // jsdom implements neither pointer capture nor scrolling, both of which Radix asks for.
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.setPointerCapture = () => {};
  Element.prototype.releasePointerCapture = () => {};
  Element.prototype.scrollIntoView = () => {};
});

const expectPickerTriggerHidesAvatar = async (
  trigger: HTMLElement
): Promise<void> => {
  // the selected user's fallback initials are on screen inside the trigger ...
  const triggerAvatar = await within(trigger).findByText("DS");
  // ... and are not announced as a second copy of the name the trigger already carries.
  expect(
    screen.queryAllByRole("img", { name: "Daniel Serrano" })
  ).not.toContain(triggerAvatar);
};

const expectPickerOptionsHideAvatar = async (): Promise<void> => {
  const listbox = await screen.findByRole("listbox");
  const optionAvatar = await within(listbox).findByText("DS");

  expect(
    within(listbox).queryAllByRole("img", { name: "Daniel Serrano" })
  ).not.toContain(optionAvatar);
  expect(screen.getByRole("option", { name: "Daniel Serrano" })).toBeTruthy();
  expect(screen.getByRole("option", { name: "Woody" })).toBeTruthy();
};

describe("UserAvatar screen reader name", () => {
  it("announces a member without a photo by their full name", async () => {
    render(<UserAvatar name="Daniel Serrano" />);

    expect(
      await screen.findByRole("img", { name: "Daniel Serrano" })
    ).toBeTruthy();
  });

  it("keeps every avatar in the board's member stack named", async () => {
    render(<UserAvatarList users={usersMock.slice(0, 4)} />);

    expect(
      await screen.findByRole("img", { name: "Daniel Serrano" })
    ).toBeTruthy();
    expect(await screen.findByRole("img", { name: "Jessie" })).toBeTruthy();
  });

  it("hides the comment author's avatar where the name is written beside it", async () => {
    render(
      withRemixStub(
        <UserContextProvider user={userMock1}>
          <ViewComment comment={commentMock1} removeComment={() => {}} />
        </UserContextProvider>
      )
    );

    // Jessie's fallback initials are on screen ...
    expect(await screen.findByText("J")).toBeTruthy();
    // ... beside the name, which is therefore written exactly once ...
    expect(screen.getAllByText("Jessie")).toHaveLength(1);
    // ... and the avatar is not announced as a second copy of it.
    expect(screen.queryByRole("img", { name: "Jessie" })).toBeNull();
  });

  it("hides the sign-in picker's avatar and keeps the trigger named", async () => {
    render(withRemixStub(<LoginView users={usersMock} />));

    const trigger = await screen.findByRole("combobox", {
      name: "Open user select",
    });
    await expectPickerTriggerHidesAvatar(trigger);
  });

  it("names each sign-in option by the user name alone", async () => {
    const user = userEvent.setup();
    render(withRemixStub(<LoginView users={usersMock} />));

    await user.click(
      screen.getByRole("combobox", { name: "Open user select" })
    );

    await expectPickerOptionsHideAvatar();
  });

  it("hides the assignee picker's avatar and names each option by the user name alone", async () => {
    const user = userEvent.setup();
    render(
      withRemixStub(
        <ProjectContextProvider project={projectMock1}>
          <SelectAsignee initAsignee={userMock1} />
        </ProjectContextProvider>
      )
    );

    const trigger = await screen.findByRole("combobox", {
      name: "Open asignee select",
    });
    await expectPickerTriggerHidesAvatar(trigger);

    await user.click(trigger);

    await expectPickerOptionsHideAvatar();
  });

  it("names the account button and hides the avatar beside the name in its menu", async () => {
    const user = userEvent.setup();
    render(
      withRemixStub(
        <UserContextProvider user={userMock1}>
          <UserProfile />
        </UserContextProvider>
      )
    );

    // the account button's own avatar stands alone, so it names the button ...
    const accountButton = await screen.findByRole("button", {
      name: "Daniel Serrano",
    });
    // ... while the menu repeats the name as text, so its avatar stays hidden.
    await user.click(accountButton);

    expect(
      await screen.findByRole("menuitem", { name: "Daniel Serrano" })
    ).toBeTruthy();
    expect(screen.getAllByText("Daniel Serrano")).toHaveLength(1);
  });

  it("hides the member menu's avatars, keeping each name", async () => {
    const user = userEvent.setup();
    render(<UserAvatarList users={usersMock} />);

    // the stack shows the first four members, the rest live behind the "+N" trigger
    await user.click(screen.getByRole("button", { name: "6+" }));

    expect(
      await screen.findByRole("menuitem", { name: "Mr Potato" })
    ).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Andy Davis" })).toBeTruthy();
  });

  it("hides the issue panel's reporter avatar where the name is written beside it", async () => {
    render(
      withRemixStub(
        <UserContextProvider user={userMock1}>
          <ProjectContextProvider project={projectMock1}>
            <IssuePanel issue={todoIssuesMock1[0]} />
          </ProjectContextProvider>
        </UserContextProvider>
      )
    );

    expect(await screen.findByText("Reporter")).toBeTruthy();
    const reporterChip = (
      document.querySelector('input[name="reporter"]') as HTMLElement
    ).parentElement as HTMLElement;

    // the reporter's fallback initials are on screen, beside the name written out for the reader ...
    const chipAvatar = await within(reporterChip).findByText("DS");
    expect(within(reporterChip).getByText("Daniel Serrano")).toBeTruthy();
    // ... and are not announced as a second copy of that name ...
    expect(
      screen.queryAllByRole("img", { name: "Daniel Serrano" })
    ).not.toContain(chipAvatar);
    // ... while the comment box's avatar, which stands on its own, still is announced.
    expect(
      await screen.findByRole("img", { name: "Daniel Serrano" })
    ).toBeTruthy();
  });

  it("hides the create-project panel's member avatar where the name is written beside it", async () => {
    render(
      withRemixStub(
        <UserContextProvider user={userMock1}>
          <CreateProjectPanelView users={usersMock} />
        </UserContextProvider>
      )
    );

    // the member row writes the name out as text, so it is announced exactly once ...
    const name = await screen.findByText("Jessie");
    expect(screen.getAllByText("Jessie")).toHaveLength(1);
    // ... and the avatar beside it is not announced as a second copy of that name.
    const rowAvatar = await screen.findByText("J");
    expect(screen.queryAllByRole("img", { name: "Jessie" })).not.toContain(
      rowAvatar
    );
    expect(name).toBeTruthy();
  });
});
