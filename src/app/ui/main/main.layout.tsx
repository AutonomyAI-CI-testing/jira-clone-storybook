import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const isHeaderHidden = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.hideHeader
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isHeaderHidden && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

/**
 * A route can export `handle` with `hideHeader: true` to render its page
 * without the app header.
 */
export interface RouteHandle {
  hideHeader?: boolean;
}

interface Props {
  user: User;
}
