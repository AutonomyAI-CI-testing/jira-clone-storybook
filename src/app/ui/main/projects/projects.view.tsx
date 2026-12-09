import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="grid min-h-screen w-full place-items-center bg-black">
      <h1 className="font-primary-black text-8xl text-[var(--Green600)]">Fei</h1>
      <Outlet />
    </div>
  );
};
