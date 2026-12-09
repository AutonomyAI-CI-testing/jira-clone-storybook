import { Outlet } from "react-router";

/**
 * The projects page is a bare, full-screen surface. It covers the app shell so
 * nothing but its own content is visible, and keeps the nested outlet so
 * `/projects/new` still renders on top of it.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-[color:var(--Green600)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
