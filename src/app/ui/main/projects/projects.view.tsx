import { Outlet } from "react-router";

// The projects page is a plain splash screen now. The Outlet stays so the
// /projects/new child route still mounts.
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-50 grid place-items-center bg-black">
        <h1 className="font-primary-black text-8xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
