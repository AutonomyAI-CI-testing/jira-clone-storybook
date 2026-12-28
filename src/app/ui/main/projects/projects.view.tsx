import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-full w-full bg-black flex-center">
        <h1 className="font-primary-black text-5xl text-[#00ff00]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
