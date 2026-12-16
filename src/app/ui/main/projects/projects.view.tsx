import { Outlet } from "react-router";

/**
 * The projects screen is a full-page splash: a black surface with a single
 * centred wordmark. Both colours are deliberate literals for this screen —
 * the token set has no black surface, and the theme-aware `font-success`
 * token resolves to a dark green on the light theme, which is unreadable on
 * black. `--Green400` is the palette's own green.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-[var(--Green400)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
