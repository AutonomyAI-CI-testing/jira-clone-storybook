import { Outlet } from "react-router";

/**
 * A black splash screen showing the "Fei" wordmark centred in it.
 *
 * This view deliberately steps outside the semantic token layer: the screen is
 * a flat black page with a fixed green wordmark, so `bg-black` (declared in
 * tailwind.config.js) and the palette's green are used directly instead of a
 * themed surface/ink role that no theme class supplies.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-8xl text-[#22a06b]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
