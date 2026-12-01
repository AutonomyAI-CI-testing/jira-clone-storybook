import { Outlet } from "react-router";

/**
 * The projects page is a single centred word on a black background.
 * Child routes (the create project panel) keep rendering through the outlet.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex flex-1 flex-col bg-black">
      <div className="flex flex-1 items-center justify-center">
        <h1 className="font-primary-black text-5xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </div>
  );
};
