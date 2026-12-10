import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const activeRoute = matches[matches.length - 1];
  const showHeader = !(activeRoute?.handle as RouteHandle | undefined)
    ?.hideHeader;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {showHeader ? <Header /> : null}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

interface RouteHandle {
  hideHeader?: boolean;
}
