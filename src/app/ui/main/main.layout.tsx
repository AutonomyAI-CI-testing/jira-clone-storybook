import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

const SPLASH_ROUTE = "/projects";

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();
  // The projects index is a splash screen that fills the viewport with its
  // own surface, so the header would be the only thing on top of it.
  const isSplashScreen = pathname === SPLASH_ROUTE;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {isSplashScreen ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
