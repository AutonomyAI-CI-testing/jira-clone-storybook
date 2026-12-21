import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

type RouteHandle = {
  hideHeader?: boolean;
};

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const activeRoute = matches[matches.length - 1];
  const { hideHeader } = (activeRoute?.handle ?? {}) as RouteHandle;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {/* A route can ask for a page without the header; its children keep it. */}
        {!hideHeader && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
