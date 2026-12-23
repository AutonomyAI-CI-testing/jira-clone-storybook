import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex min-h-screen w-full items-center justify-center bg-black">
        <span className="font-primary-black leading-none text-[clamp(4rem,20vw,12rem)] text-[var(--Green600)]">
          Fei
        </span>
      </div>
      <Outlet />
    </>
  );
};
