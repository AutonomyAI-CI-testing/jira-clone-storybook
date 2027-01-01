import { Outlet } from "react-router";

// The projects page shows a single splash word and nothing else.
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-7xl text-[#ff0000]">Fei</h1>
      <Outlet />
    </div>
  );
};
