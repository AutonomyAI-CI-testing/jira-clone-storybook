import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  // The route that owns the viewport can opt out of the header.
  const leafHandle = matches[matches.length - 1]?.handle as
    | RouteHandle
    | undefined;
  const isFullscreen = leafHandle?.fullscreen === true;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {isFullscreen ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface RouteHandle {
  fullscreen?: boolean;
}

interface Props {
  user: User;
}
