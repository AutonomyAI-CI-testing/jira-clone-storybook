import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

type MainLayoutHandle = {
  /** A route that paints the whole viewport, so the header would sit on top of it. */
  fullBleed?: boolean;
};

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const isFullBleed = matches.some(
    (match) => (match.handle as MainLayoutHandle | undefined)?.fullBleed
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {isFullBleed ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
