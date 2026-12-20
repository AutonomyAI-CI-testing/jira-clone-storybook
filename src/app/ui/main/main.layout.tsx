import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

/**
 * The `handle` a route can export to opt out of the app chrome: a page that
 * owns the whole viewport (no header, no navigation) sets `hideChrome: true`.
 */
export type MainRouteHandle = {
  hideChrome?: boolean;
};

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const leafHandle = matches[matches.length - 1]?.handle as
    MainRouteHandle | undefined;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!leafHandle?.hideChrome && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
