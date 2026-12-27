import { Outlet } from "react-router";

/**
 * A standalone, full-bleed screen. It deliberately sits outside the themed
 * app shell: the design tokens define no black surface and no plain red ink,
 * so the two values this screen needs are written directly.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-screen w-full items-center justify-center bg-black">
        <h1 className="font-primary-black text-8xl text-[color:var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
