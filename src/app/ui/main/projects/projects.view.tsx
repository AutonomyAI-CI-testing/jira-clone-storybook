import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-[clamp(4rem,15vw,12rem)] leading-none text-font-success">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
