import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="grid h-full w-full place-items-center bg-black">
        <span className="font-primary-black text-7xl text-font-success">
          Fei
        </span>
      </div>
      <Outlet />
    </>
  );
};
