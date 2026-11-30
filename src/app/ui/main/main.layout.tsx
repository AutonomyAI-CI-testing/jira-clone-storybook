import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

type FullBleedHandle = { fullBleed?: boolean };

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  // A full-bleed route fills the window with its own screen, so the header
  // would only add chrome on top of it.
  const isFullBleed = matches.some(
    (match) => (match.handle as FullBleedHandle | undefined)?.fullBleed === true
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {!isFullBleed && <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
