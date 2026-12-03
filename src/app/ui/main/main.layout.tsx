import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const handle = matches[matches.length - 1]?.handle as
    | MainLayoutHandle
    | undefined;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!handle?.hideHeader && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

export interface MainLayoutHandle {
  /**
   * A route that renders its own full-screen page sets this in its `handle`,
   * so the app header is not rendered above it.
   */
  hideHeader?: boolean;
}

interface Props {
  user: User;
}
