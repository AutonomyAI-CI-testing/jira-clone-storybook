import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-[clamp(4rem,15vw,12rem)] leading-none text-font-accent-green-bold">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
