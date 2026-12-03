import { Outlet, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// Screens that paint their own full-bleed surface instead of the app header.
const FULL_BLEED_ROUTES = ["/projects"];

export const MainLayout = ({ user }: Props) => {
  const location = useLocation();
  const showHeader = !FULL_BLEED_ROUTES.includes(location.pathname);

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
