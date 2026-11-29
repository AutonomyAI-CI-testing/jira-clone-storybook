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

/** Chrome options a route opts into by exporting `handle`. */
export interface RouteHandle {
  /** Renders the route without the app header. */
  hideHeader?: boolean;
}

interface Props {
  user: User;
}
