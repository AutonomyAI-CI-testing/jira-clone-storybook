import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* Full-bleed screen: the projects page is a black canvas with the app
      name centered on it. The layout renders no header for this route, so
      nothing else is on screen. */}
      <div className="fixed inset-0 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl text-[#ff0000]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
