import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="grid w-full flex-1 place-items-center bg-black">
        <h1 className="font-primary-black text-5xl text-[#00ff00]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
