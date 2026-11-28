import { Outlet } from "react-router";

/**
 * The projects page is a bare screen: a black page showing only the "Fei"
 * wordmark. The `<Outlet />` is kept so the nested `/projects/new` route
 * (rendered as a dialog) still has a place to render.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-8xl text-[color:var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
