import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black">
      <h1 className="text-center font-primary-black text-6xl text-font-success sm:text-8xl">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
