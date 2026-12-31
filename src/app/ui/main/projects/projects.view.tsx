import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-black">
      <div className="flex flex-1 items-center justify-center">
        <h1 className="text-center font-primary-black text-[clamp(6rem,22vw,20rem)] leading-none text-[var(--Green400)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </div>
  );
};
