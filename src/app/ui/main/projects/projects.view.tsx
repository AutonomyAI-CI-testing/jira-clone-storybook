import { Outlet } from "react-router";

// The projects page is a full-page takeover: a black screen with a single word.
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-[clamp(3rem,18vw,12rem)] leading-none text-[var(--Green400)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
