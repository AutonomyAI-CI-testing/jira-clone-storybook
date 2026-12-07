import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center bg-black">
      <h1 className="font-primary-black text-[8rem] leading-none text-[color:var(--Green600)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
