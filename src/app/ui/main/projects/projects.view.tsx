import { Outlet } from "react-router";

/**
 * The projects index is a bare page: a black canvas with a single centred
 * word. It carries no heading, no actions and no project list. The nested
 * create-project route still renders through the outlet.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="h-full min-h-screen w-full bg-black">
      <div className="flex h-full w-full items-center justify-center">
        <h1 className="font-primary-black text-9xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </div>
  );
};
