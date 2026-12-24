import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="grid h-full w-full place-items-center bg-black">
        <h1 className="font-primary-black text-[16vw] leading-none text-icon-accent-green">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
