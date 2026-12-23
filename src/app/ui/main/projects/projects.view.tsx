import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full flex-1 bg-black flex-center">
      <h1 className="font-primary-black text-9xl text-[var(--Red600)]">Fei</h1>
      <Outlet />
    </div>
  );
};
