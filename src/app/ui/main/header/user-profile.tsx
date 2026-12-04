import { useSubmit } from "react-router";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { FaPowerOff } from "react-icons/fa";
import cx from "classix";
import { useUserStore } from "@app/store/user.store";
import { UserAvatar } from "@app/components/user-avatar/user-avatar";
import { Button } from "@app/components/button/button";

export const UserProfile = (): JSX.Element => {
  const { user } = useUserStore();
  const submit = useSubmit();

  // A menu item consumes Enter and Space to select itself, so a submit button
  // nested inside it is never activated by the keyboard. Log out runs from the
  // item's own select event instead, which every activation path reaches.
  const logOut = (): void => {
    submit(null, { action: "action/logout", method: "post" });
  };

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="ml-1 rounded-full outline outline-2 outline-border-disabled hover:outline-border-brand">
        <UserAvatar {...user} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={5}
          className={cx(
            "z-50 rounded bg-elevation-surface-overlay shadow-md",
            "radix-side-bottom:animate-slide-down radix-side-top:animate-slide-up"
          )}
        >
          <DropdownMenu.Item className="flex flex-col items-center p-3 !outline-none">
            <UserAvatar {...user} size={80} />
            <span className="mt-2 text-lg text-font">{user.name}</span>
          </DropdownMenu.Item>
          <DropdownMenu.Separator className="h-px bg-border" />
          <DropdownMenu.Item
            asChild
            className="select-none p-1 !outline-none"
            onSelect={logOut}
          >
            <Button
              color="danger"
              variant="subtlest"
              type="button"
              className="w-full"
              aria-label="Log out"
            >
              <FaPowerOff />
              <span>Log out</span>
            </Button>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
