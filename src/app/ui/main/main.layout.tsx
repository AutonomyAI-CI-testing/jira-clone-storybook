import { Outlet } from "react-router";
import cx from "classix";
import { User } from "@domain/user/user";
import { UserContextProvider } from "@app/store/user.store";
import { Header } from "./header/header";

export const MainLayout = ({ user }: Props) => {
  return (
    <UserContextProvider user={user}>
      <div className="flex h-full flex-col">
        <SkipToContentLink />
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 flex-col focus:outline-none"
        >
          <Outlet />
        </main>
      </div>
    </UserContextProvider>
  );
};

const SkipToContentLink = (): JSX.Element => (
  // Hidden above the top edge rather than with `sr-only`: revealing it with
  // `focus:not-sr-only` would put it back in the flex flow and shove the header down.
  <a
    href="#main-content"
    className={cx(
      "absolute left-4 top-2 z-50 -translate-y-20 rounded bg-elevation-surface-overlay px-4 py-2",
      "font-primary-bold text-sm text-font shadow-md",
      "transition-transform duration-150 ease-in-out focus:translate-y-0"
    )}
  >
    Skip to content
  </a>
);

interface Props {
  user: User;
}
