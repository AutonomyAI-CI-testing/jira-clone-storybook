import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-elevation-surface-splash">
      <div className="flex flex-1 items-center justify-center">
        <h1 className="font-primary-black text-5xl text-font-splash">Fei</h1>
      </div>
      <Outlet />
    </div>
  );
};
