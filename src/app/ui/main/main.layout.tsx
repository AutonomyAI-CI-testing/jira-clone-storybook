import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

/**
 * Route handle read by `MainLayout`. A route marked `bare` fills the window on
 * its own, without the app header.
 */
export type RouteHandle = {
  bare?: boolean;
};

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const isBare = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.bare === true
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isBare && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
