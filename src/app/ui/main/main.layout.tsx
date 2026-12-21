import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();

  // A route can take over the whole viewport by exporting
  // `handle = { fullScreen: true }`; the app header is then left out and the
  // page renders edge to edge.
  const isFullScreen = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.fullScreen === true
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

interface RouteHandle {
  fullScreen?: boolean;
}

interface Props {
  user: User;
}
