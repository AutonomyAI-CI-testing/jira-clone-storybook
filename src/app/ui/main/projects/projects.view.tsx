import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* Full-viewport takeover: the projects route shows nothing but the wordmark.
          The surface and text colours are fixed rather than themed on purpose, so the
          wordmark reads the same in every theme; the green is the palette's Green600. */}
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#000000]">
        <h1 className="font-primary-black text-[clamp(4rem,18vw,14rem)] leading-none text-[#22a06b]">
          Fei
        </h1>
      </div>
      {/* Kept so the nested "new project" panel route still renders. */}
      <Outlet />
    </>
  );
};
