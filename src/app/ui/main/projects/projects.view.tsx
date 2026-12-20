import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="relative h-full w-full bg-black">
      <div className="grid h-full w-full place-items-center">
        <h1 className="font-primary-black text-5xl text-[var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </div>
  );
};
