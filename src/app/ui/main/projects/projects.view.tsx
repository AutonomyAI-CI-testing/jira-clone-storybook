import { Outlet } from "react-router";

// Plain black and plain green on purpose: this splash sits outside the theme
// palette, whose greens are muted teal-toned shades rather than a plain green.
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <span className="font-primary-black text-9xl leading-none text-[#00ff00]">
          Fei
        </span>
      </div>
      <Outlet />
    </>
  );
};
