import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-full w-full flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-7xl text-[#00ff00] sm:text-8xl lg:text-9xl">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
