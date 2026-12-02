import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const routeHandle = matches[matches.length - 1]?.handle as
    | MainLayoutHandle
    | undefined;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!routeHandle?.hideChrome && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

/**
 * A route module can export a `handle` with these fields to change how the
 * main layout wraps it.
 */
export interface MainLayoutHandle {
  /** Renders the route full page, without the app header. */
  hideChrome?: boolean;
}
