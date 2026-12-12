import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const isHeaderHidden = matches.some(
    (match) => (match.handle as RouteHandle | undefined)?.hideHeader === true
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isHeaderHidden && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

// A route opts out of the app header by exporting this handle, so a screen
// that is meant to own the whole viewport can render without chrome above it.
interface RouteHandle {
  hideHeader?: boolean;
}
