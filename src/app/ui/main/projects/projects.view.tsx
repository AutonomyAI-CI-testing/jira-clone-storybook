import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex w-full flex-grow flex-col items-center justify-center bg-black">
        <h1 className="font-primary-black text-[clamp(4rem,18vw,16rem)] leading-none text-[#00ff00]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
