import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="relative h-full bg-black">
      <div className="grid h-full place-items-center">
        <h1 className="font-primary-black text-8xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </div>
  );
};
