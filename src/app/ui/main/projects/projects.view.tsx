import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black">
      <h1 className="font-primary-black text-9xl text-font-success">Fei</h1>
      {/* The nested "create project" route renders here, over the splash. */}
      <Outlet />
    </div>
  );
};
