import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// Routes that render their own full-screen surface get no app chrome.
const chromelessPaths = ["/projects"];

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();
  const isChromeless = chromelessPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isChromeless && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
