import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// The projects index renders its own full-screen page and shows no header chrome.
const HEADERLESS_ROUTE = "/projects";

export const MainLayout = ({ user }: Props) => {
  const { pathname } = useLocation();
  const showHeader = pathname !== HEADERLESS_ROUTE;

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
