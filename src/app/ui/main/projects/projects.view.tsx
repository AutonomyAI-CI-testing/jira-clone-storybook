import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex w-full flex-1 items-center justify-center bg-black">
      <h1 className="font-primary-black text-[length:clamp(3.5rem,12vw,9rem)] leading-none text-[color:var(--Green600)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
