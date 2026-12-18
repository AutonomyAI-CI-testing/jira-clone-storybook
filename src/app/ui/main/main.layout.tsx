import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// Routes that render their own full-page surface, so the app header stays out
// of the way and nothing else shows on them.
const HEADERLESS_ROUTES = ["/projects", "/projects/new"];

export const MainLayout = ({ user }: Props) => {
  // Trailing slashes are not part of the route, so they are ignored here too.
  const pathname = useLocation().pathname.replace(/\/+$/, "");
  const showHeader = !HEADERLESS_ROUTES.includes(pathname);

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
