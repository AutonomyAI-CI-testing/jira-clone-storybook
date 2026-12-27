import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* A standalone splash: it sits outside the themed surfaces on purpose,
          so it paints plain black and takes the palette's green step directly
          instead of a semantic role. */}
      <div className="flex min-h-screen items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl leading-none text-[var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
