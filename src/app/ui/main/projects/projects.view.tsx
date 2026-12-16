import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-full min-h-screen items-center justify-center bg-black">
        <h1 className="font-primary-black text-7xl text-[#00ff00]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
