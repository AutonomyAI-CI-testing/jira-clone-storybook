import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/*
        Deliberately theme-independent splash: a black page with a single word.
        It uses the fixed palette green (--Green600, #22a06b) instead of a
        semantic token so the colour does not shift with the active theme.
      */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-[10rem] leading-none text-[#22a06b]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
