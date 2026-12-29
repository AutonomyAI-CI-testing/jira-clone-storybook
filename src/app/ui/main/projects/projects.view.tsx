import { Outlet } from "react-router";

// Plain black and plain red on purpose: this splash sits outside the theme
// palette, whose reds are muted brick tones rather than a plain red.
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <span className="font-primary-black text-9xl leading-none text-[#ff0000]">
          Fei
        </span>
      </div>
      <Outlet />
    </>
  );
};
