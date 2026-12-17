import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

/** Handle a route exports to opt out of the app's header. */
export interface MainRouteHandle {
  hideHeader?: boolean;
}

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const hideHeader = matches.some(
    (match) => (match.handle as MainRouteHandle | undefined)?.hideHeader === true
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {hideHeader ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
