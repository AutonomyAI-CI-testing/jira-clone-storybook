import { Outlet } from "react-router";

/**
 * Full-page brand splash. The projects list is deliberately not rendered here:
 * /projects is a single black surface with the wordmark in the middle of it.
 *
 * The black and the green are literals on purpose. They are the look that was
 * asked for and they must stay identical in every theme, so neither can come
 * from the per-theme semantic tokens.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-[#22a06b]">Fei</h1>
      <Outlet />
    </div>
  );
};
