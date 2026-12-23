import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const showHeader = matches.every((match) => !isHeaderHidden(match.handle));

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {showHeader && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

const isHeaderHidden = (handle: unknown): boolean =>
  typeof handle === "object" &&
  handle !== null &&
  "hideHeader" in handle &&
  handle.hideHeader === true;

interface Props {
  user: User;
}

/**
 * A route exports this as its `handle` to opt out of the app header, leaving
 * the page to fill the whole viewport.
 */
export interface MainLayoutHandle {
  hideHeader?: boolean;
}
