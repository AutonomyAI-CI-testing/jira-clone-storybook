import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const hideHeader = useMatches().some(
    (match) => (match.handle as MainLayoutHandle | undefined)?.hideHeader
  );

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

/**
 * Per-route options a page opts into by exporting `handle` from its route
 * module. Pages that are nothing but their own full-bleed surface, such as the
 * projects splash, hide the app header so no shell chrome sits over them.
 */
export interface MainLayoutHandle {
  hideHeader?: boolean;
}
