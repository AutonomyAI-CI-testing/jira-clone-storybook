import { Outlet } from "react-router";

/**
 * The projects page is a plain splash: a black surface covering the whole
 * viewport with a single green wordmark in the middle of it, and nothing else.
 * The outlet is kept so nested routes (the create project panel) still open
 * on top of it.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-5xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
