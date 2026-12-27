import { Outlet } from "react-router";

/**
 * The projects page is a full-bleed splash: a black page with the product name
 * in the centre and nothing else. It is deliberately theme-independent, so the
 * black surface and the green display colour come from the raw palette instead
 * of the semantic aliases, which would change from theme to theme.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-[clamp(5rem,18vw,14rem)] leading-none text-[color:var(--Green600)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
