import { Outlet } from "react-router";

/**
 * The projects page is a full-bleed splash: a black page with the app name
 * centred in red and nothing else. The projects list is not rendered here;
 * the outlet stays so `/projects/new` keeps working.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-full w-full items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl leading-none text-[#ff0000]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
