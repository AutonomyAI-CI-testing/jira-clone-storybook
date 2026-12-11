import { Outlet, useMatches } from "react-router";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  const matches = useMatches();
  const isBareLayout = matches.some(
    (match) => (match.handle as MainLayoutHandle | undefined)?.layout === "bare"
  );

  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        {isBareLayout ? null : <Header />}
        <Outlet />
      </div>
    </UserContextProvider>
  );
};

interface Props {
  user: User;
}

/** Exported by a route module to control how the main layout wraps it. */
export interface MainLayoutHandle {
  /** `bare` renders the route without the app header. */
  layout?: "bare";
}
