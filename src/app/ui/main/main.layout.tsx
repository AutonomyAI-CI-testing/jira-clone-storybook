import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

/** Routes that paint the whole screen themselves and take no app chrome. */
const FULL_BLEED_ROUTES = new Set(["/projects"]);

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();
  const isFullBleed = FULL_BLEED_ROUTES.has(pathname);

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isFullBleed && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
