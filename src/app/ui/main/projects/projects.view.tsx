import { Outlet } from "react-router";

/**
 * The projects page is a full-bleed splash: a black surface with the app name
 * centered on it, and nothing else. The route declares `handle.fullScreen`, so
 * MainLayout leaves the app header out and this view owns the whole viewport.
 *
 * The black surface and the green name are deliberately not theme-bound: this
 * page is meant to look the same whichever theme is selected. The name is also
 * set at a splash scale that has no step on the type scale, because it is the
 * only content on the page.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-[clamp(5rem,13vw,13rem)] leading-none text-[var(--Green600)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
