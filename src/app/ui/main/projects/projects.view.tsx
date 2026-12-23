import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-[10rem] leading-none text-[var(--Green600)]">
        Fei
      </h1>
      {/* The create-project panel (projects/new) renders here. */}
      <Outlet />
    </div>
  );
};
