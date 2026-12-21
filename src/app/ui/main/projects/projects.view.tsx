import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full flex-grow items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-icon-accent-green">Fei</h1>
      {/* The nested "new project" route renders its panel through a portal,
          so it keeps working from here. */}
      <Outlet />
    </div>
  );
};
