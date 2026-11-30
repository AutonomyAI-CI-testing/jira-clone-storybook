import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const activeHandle = matches[matches.length - 1]?.handle as
    RouteHandle | undefined;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {activeHandle?.hideAppChrome ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

/**
 * The `handle` a route module can export to talk to the main layout. A route
 * that renders a bare, full-page screen opts out of the app header.
 */
export interface RouteHandle {
  hideAppChrome?: boolean;
}

interface Props {
  user: User;
}
