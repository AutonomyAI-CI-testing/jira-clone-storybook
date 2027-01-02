import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  // The innermost matched route decides, so a screen can take over the whole
  // window by hiding the app header while a nested screen keeps it.
  const activeMatch = matches[matches.length - 1];
  const hideHeader =
    (activeMatch?.handle as RouteHandle | undefined)?.hideHeader === true;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {hideHeader ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

export interface RouteHandle {
  hideHeader?: boolean;
}

interface Props {
  user: User;
}
