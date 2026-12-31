import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-[clamp(5rem,20vw,15rem)] leading-none text-[#22a06b]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
