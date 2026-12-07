import { Outlet } from "react-router";

// This page sits outside the theme tokens on purpose: a fixed black canvas with
// the word "Fei" centred, so the green is written as a literal instead of a
// theme-dependent colour role.
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-full w-full items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl text-[#22a06b]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
