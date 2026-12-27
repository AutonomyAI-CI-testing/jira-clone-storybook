import { Outlet } from "react-router";

/**
 * Full-bleed screen for the projects route: a black page with the product name
 * centred in green, and nothing else.
 *
 * The background is deliberately literal, and the green is taken from the
 * palette ramp rather than a semantic token: this screen is meant to look the
 * same in every theme, and the semantic text greens are too dark to read on
 * black.
 *
 * The <Outlet /> is kept so the nested create-project route still has a place
 * to mount.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#000000]">
      <h1 className="font-primary-black leading-none text-[clamp(4rem,18vmin,14rem)] text-[var(--Green400)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
