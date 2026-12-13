import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const hideHeader = useMatches().some((match) => isHeaderHidden(match.handle));

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!hideHeader && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

// A route opts out of the main header, for a full-bleed page, by exporting
// `handle = { hideHeader: true }`.
const isHeaderHidden = (handle: unknown): boolean =>
  typeof handle === "object" &&
  handle !== null &&
  (handle as RouteHandle).hideHeader === true;

export interface RouteHandle {
  hideHeader?: boolean;
}

interface Props {
  user: User;
}
