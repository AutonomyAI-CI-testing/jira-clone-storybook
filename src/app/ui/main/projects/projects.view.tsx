import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/*
        One-off full-page splash. The design system has no token for a black
        surface or a pure green, and the page is deliberately theme-independent,
        so the two colours are written as literals here.
      */}
      <div className="flex min-h-screen flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-5xl text-[#00ff00]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
