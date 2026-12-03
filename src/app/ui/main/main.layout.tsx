import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// The projects page paints its own full-screen shell, so the shared header is
// left out there and only the page itself is rendered.
const FULL_SCREEN_ROUTE = "/projects";

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();
  const isFullScreenRoute = pathname === FULL_SCREEN_ROUTE;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isFullScreenRoute && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
