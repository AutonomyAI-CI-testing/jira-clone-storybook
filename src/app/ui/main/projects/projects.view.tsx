import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-[clamp(4rem,18vw,14rem)] leading-none text-[color:var(--Green400)]">
          Fei
        </h1>
      </div>
      {/* Nested routes, like /projects/new, render above the cover */}
      <Outlet />
    </>
  );
};
