import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();

  // A route can opt out of the app header by exporting
  // `handle = { hideChrome: true }` from its module.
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

interface RouteHandle {
  hideChrome?: boolean;
}
