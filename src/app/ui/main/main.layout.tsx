import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const hideChrome = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.hideChrome
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!hideChrome && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

/**
 * Shape of the `handle` a route module exports to control the app chrome.
 */
export interface RouteHandle {
  /** Renders the route full-page, with no header above it. */
  hideChrome?: boolean;
}
