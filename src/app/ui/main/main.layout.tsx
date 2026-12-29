import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

// Screens listed here are full-bleed and paint their own background, so the
// app header would otherwise sit on top of them.
const HEADERLESS_PATHS = ["/projects"];

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const isHeaderless = matches.some((match) =>
    HEADERLESS_PATHS.includes(match.pathname)
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {isHeaderless ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}
