import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { UserContextProvider } from "@app/store/user.store";
import { userMock1 } from "@domain/user/user.mock";
import { UserProfile } from "./user-profile";

interface LogOutRequest {
  method: string;
  pathname: string;
}

const renderUserProfile = (
  onLogOut: (request: LogOutRequest) => void
): void => {
  const RemixStub = createRoutesStub([
    {
      path: "/action/logout",
      Component: () => null,
      action: ({ request }) => {
        onLogOut({
          method: request.method,
          pathname: new URL(request.url).pathname,
        });
        return null;
      },
    },
    {
      id: "main",
      Component: () => (
        <UserContextProvider user={userMock1}>
          <UserProfile />
        </UserContextProvider>
      ),
      children: [{ path: "/projects/:projectId/board", Component: () => null }],
    },
  ]);

  render(<RemixStub initialEntries={["/projects/jira-clone/board"]} />);
};

// The menu is opened with the keyboard so the item under test is the one that
// gets focus: a pointer-opened menu focuses its content instead.
const openMenuWithKeyboard = async (
  user: ReturnType<typeof userEvent.setup>
): Promise<void> => {
  screen.getByRole("button").focus();
  await user.keyboard("{Enter}");
  await screen.findByRole("menu");
};

const focusLogOutItem = async (
  user: ReturnType<typeof userEvent.setup>
): Promise<HTMLElement> => {
  const item = screen.getByRole("menuitem", { name: "Log out" });

  for (let i = 0; i < 3 && document.activeElement !== item; i++) {
    await user.keyboard("{ArrowDown}");
  }

  return item;
};

describe("UserProfile", () => {
  it("logs out when the account menu's log out item is activated with the keyboard", async () => {
    const user = userEvent.setup();
    const logOut = vi.fn();
    renderUserProfile(logOut);

    await openMenuWithKeyboard(user);
    const item = await focusLogOutItem(user);
    expect(document.activeElement).toBe(item);

    await user.keyboard("{Enter}");

    await waitFor(() => expect(logOut).toHaveBeenCalledTimes(1));
    expect(logOut).toHaveBeenCalledWith({
      method: "POST",
      pathname: "/action/logout",
    });
  });

  it("logs out when the account menu's log out item is clicked", async () => {
    const user = userEvent.setup();
    const logOut = vi.fn();
    renderUserProfile(logOut);

    await user.click(screen.getByRole("button"));
    await user.click(await screen.findByRole("menuitem", { name: "Log out" }));

    await waitFor(() => expect(logOut).toHaveBeenCalledTimes(1));
    expect(logOut).toHaveBeenCalledWith({
      method: "POST",
      pathname: "/action/logout",
    });
  });

  it("keeps the log out item as the single interactive element of the menu item", async () => {
    const user = userEvent.setup();
    renderUserProfile(vi.fn());

    await openMenuWithKeyboard(user);
    const item = screen.getByRole("menuitem", { name: "Log out" });

    expect(item.tagName).toBe("BUTTON");
    expect(item.getAttribute("type")).toBe("button");
    expect(within(item).queryAllByRole("button")).toHaveLength(0);
  });
});
