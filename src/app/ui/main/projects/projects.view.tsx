import { Outlet } from "react-router";

/**
 * The projects page is a full-viewport splash: a black surface with the app
 * name centred in green. It renders no app chrome and no project content of
 * its own, but keeps the outlet so nested panels (create project) can still
 * mount.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-screen items-center justify-center bg-black">
      <h1 className="font-primary-black text-[clamp(3rem,10vw,8rem)] leading-none text-icon-accent-green">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
