import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// Routes that render a bare, full-screen page, with no app header on top of it.
const BARE_ROUTES = ["/projects"];

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();
  const isBareRoute = BARE_ROUTES.includes(pathname.replace(/\/+$/, ""));

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isBareRoute && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
