import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full min-h-screen w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-7xl text-font-success">Fei</h1>
      {/* The nested /projects/new route renders here. */}
      <Outlet />
    </div>
  );
};
