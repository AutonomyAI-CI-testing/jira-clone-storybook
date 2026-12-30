import { Outlet } from "react-router";

/**
 * Standalone splash screen for the projects route: a black page with the
 * brand name centered on it. The route hides the app header (see
 * `routes/__main/projects.tsx`), so nothing else is rendered here.
 *
 * The green comes from the palette directly: no semantic token maps to a
 * green that reads on a black surface.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-[color:var(--Green500)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
