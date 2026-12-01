import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-font-accent-green">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
