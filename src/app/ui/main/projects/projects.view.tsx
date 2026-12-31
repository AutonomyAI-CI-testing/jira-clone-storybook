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
        {/*
          "Fei" has no descenders, so its ink sits above the middle of its line
          box; the 0.06em nudge centres the visible word rather than the box.
        */}
        <h1 className="translate-y-[0.06em] font-primary-black text-[10rem] leading-none text-[#22a06b]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
