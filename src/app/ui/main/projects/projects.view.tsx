import { Outlet } from "react-router";

/**
 * Standalone projects page: a black canvas with the name centered in large
 * green type, and no other content or chrome.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-[10rem] leading-none text-[color:var(--Green400)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
