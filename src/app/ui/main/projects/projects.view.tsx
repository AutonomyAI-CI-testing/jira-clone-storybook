import { Outlet } from "react-router";

/**
 * The projects screen is a full-page black canvas with the wordmark centered
 * on it. The <Outlet /> stays mounted so the nested "new project" route still
 * resolves, but it renders underneath the canvas.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl text-[var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
