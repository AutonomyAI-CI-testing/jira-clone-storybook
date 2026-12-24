import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* Black canvas with a single red word. It is deliberately outside the
      theme system, so it uses the palette's red directly: no semantic token
      declares black, and every red alias flips shade with the theme. */}
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-5xl text-[var(--Red600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
