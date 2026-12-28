import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  // Only the route being rendered decides: a nested route keeps the header
  // unless it asks for the same thing itself.
  const { hideHeader } = (matches[matches.length - 1]?.handle ??
    {}) as RouteHandle;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!hideHeader && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

/** Flags a screen sets on its own route to change how the main layout frames it. */
export interface RouteHandle {
  hideHeader?: boolean;
}
