import { Outlet } from "react-router";

/**
 * Full-bleed splash: a black page showing the product name, centred.
 * No app chrome, no other content.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-font-success">Fei</h1>
      {/* Keeps the nested /projects/new route mountable. */}
      <Outlet />
    </div>
  );
};
