import { Outlet } from "react-router";

/**
 * Full-bleed screen for the projects route: a black page with the product name
 * centred in red, and nothing else.
 *
 * The colours are deliberately literal. This screen sits outside the themed
 * surface palette — the design system declares no pure black and no pure red —
 * and it is meant to look identical in every theme.
 *
 * The <Outlet /> is kept so the nested create-project route still has a place
 * to mount.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#000000]">
      <h1 className="font-primary-black leading-none text-[clamp(4rem,18vmin,14rem)] text-[#ff0000]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
