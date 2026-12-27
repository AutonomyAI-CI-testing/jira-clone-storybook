import { Outlet } from "react-router";

/**
 * The projects screen is a single word on a black page and nothing else, so the
 * app header is not rendered on this route (see `main.layout.tsx`).
 *
 * Black and green are literals on purpose: this page is a fixed black/green
 * surface that has to look the same in every theme, so it deliberately does not
 * read the theme tokens.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex min-h-screen w-full items-center justify-center bg-black">
        <h1 className="font-primary-black leading-none text-[clamp(4rem,22vw,18rem)] text-[#00ff00]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
