import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="grid min-h-screen flex-1 place-items-center bg-black">
        <h1 className="font-primary-black text-9xl text-icon-accent-green">Fei</h1>
      </div>
      {/* Keeps the "new project" child route reachable from its own URL. */}
      <Outlet />
    </>
  );
};
