import { Outlet } from "react-router";

/**
 * The projects page is a full-bleed screen: the "Fei" wordmark centered on a
 * black canvas, and nothing else. The app header is hidden on this route (see
 * the `handle` export in `routes/__main/projects.tsx`).
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-font-success">Fei</h1>
      {/* The nested "new project" route renders here. */}
      <Outlet />
    </div>
  );
};
