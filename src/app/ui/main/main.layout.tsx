import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// Routes that take over the whole page with their own surface, so the
// app chrome (header) would only be in the way.
const chromelessPaths = ["/projects"];

const isChromeless = (pathname: string): boolean =>
  chromelessPaths.includes(pathname.replace(/\/+$/, "") || "/");

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();
  const showHeader = !isChromeless(pathname);

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {showHeader && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
