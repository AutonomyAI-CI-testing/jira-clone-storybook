import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-screen w-full items-center justify-center bg-black">
        <span className="font-primary-black text-[4rem] leading-none text-[#ff0000] sm:text-[8rem] lg:text-[10rem]">
          Fei
        </span>
      </div>
      <Outlet />
    </>
  );
};
