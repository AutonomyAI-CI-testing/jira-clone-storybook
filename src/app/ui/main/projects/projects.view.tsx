import { Outlet } from "react-router";

/**
 * The projects index is a standalone splash screen: a full-bleed black
 * surface with a single word centred in it. It renders no chrome of its own,
 * which is why the main layout keeps the header off this route.
 *
 * The outlet is kept so the nested "new project" route still resolves when it
 * is opened directly by its URL.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
