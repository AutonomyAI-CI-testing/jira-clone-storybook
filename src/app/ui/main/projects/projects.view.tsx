import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* The projects page is a plain splash: black page, one wordmark, nothing else. */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-[clamp(4rem,18vw,14rem)] text-[#00ff00]">
          Fei
        </h1>
      </div>
      {/* Keeps the nested "new project" panel route rendering over the splash. */}
      <Outlet />
    </>
  );
};
