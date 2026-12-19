import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();

  // A route can opt out of the shell header by exporting
  // `handle = { fullPage: true }`, so a full-page view (the projects splash)
  // is the only thing on screen.
  const isFullPage = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.fullPage === true
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isFullPage && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

interface RouteHandle {
  fullPage?: boolean;
}
