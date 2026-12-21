import { Outlet } from "react-router";

// This screen is deliberately a fixed black surface in every theme, so the word
// uses the green ramp value directly rather than a theme-dependent text role:
// the semantic roles are tuned for the theme's own surface and go muddy here.
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-[var(--Green400)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
