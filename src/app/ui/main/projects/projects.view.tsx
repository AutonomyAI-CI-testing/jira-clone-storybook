import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-[#000000]">
        <h1 className="font-primary-black text-[8rem] leading-none text-[#00ff00]">
          Fei
        </h1>
      </div>
      {/* Nested routes, such as /projects/new, still render over this page. */}
      <Outlet />
    </>
  );
};
