import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-black">
      <h1 className="font-primary-black text-[length:clamp(4rem,18vw,16rem)] leading-none text-icon-accent-green">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
