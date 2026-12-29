import { Outlet } from "react-router";

/**
 * The projects page is a full-screen splash: it covers the app shell
 * (header included) so the page shows nothing but the wordmark.
 * The panel routed below (/projects/new) is kept.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl text-icon-accent-green">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
