import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  // A route can opt out of the app bar with `export const handle = {
  // hideHeader: true }`, so a page can own the whole viewport.
  const matches = useMatches();
  const hideHeader = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.hideHeader,
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!hideHeader && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface RouteHandle {
  hideHeader?: boolean;
}

interface Props {
  user: User;
}
