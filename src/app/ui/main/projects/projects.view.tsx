import { Outlet } from "react-router";

/**
 * The projects screen is a single-message splash: a black page with one word
 * centered on it. It reads no data of its own, but keeps the router outlet so
 * the nested project routes still have somewhere to render.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-7xl text-[color:var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
