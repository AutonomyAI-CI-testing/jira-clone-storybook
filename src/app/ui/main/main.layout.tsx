import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const activeRoute = matches[matches.length - 1];
  const handle = activeRoute?.handle as RouteHandle | undefined;

  // A route opts out of the app chrome by declaring `fullBleed` in its handle.
  const fullBleed = handle?.fullBleed;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!fullBleed && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

interface RouteHandle {
  fullBleed?: boolean;
}
