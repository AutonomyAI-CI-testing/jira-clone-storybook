import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

/**
 * Routes whose page owns the whole viewport. The layout keeps the app header
 * out of them, so the page is the only thing on screen.
 */
export const CHROMELESS_ROUTES: readonly string[] = ["/projects"];

/**
 * Whether the route at `pathname` renders without the app header. A trailing
 * slash is ignored, so `/projects/` behaves like `/projects`.
 */
export const isChromelessRoute = (pathname: string): boolean => {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  return CHROMELESS_ROUTES.includes(normalized);
};

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isChromelessRoute(pathname) && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
