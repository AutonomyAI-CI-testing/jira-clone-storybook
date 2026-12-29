import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

/**
 * Handle a route module can export to describe how it wants to be framed.
 */
export type MainLayoutHandle = {
  /** `false` for a route that owns the whole screen and shows no app header. */
  chrome?: boolean;
};

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const handle = matches[matches.length - 1]?.handle as
    | MainLayoutHandle
    | undefined;
  const showHeader = handle?.chrome !== false;

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {showHeader ? <Header /> : null}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
