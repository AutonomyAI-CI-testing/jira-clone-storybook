import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const isFullScreen = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.fullScreen
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isFullScreen && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

// A route module declares this in its `handle` when its screen takes over the
// whole viewport and the app header would only get in the way.
type RouteHandle = {
  fullScreen?: boolean;
};
