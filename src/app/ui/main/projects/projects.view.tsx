import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* Deliberately off-system: the page is a plain black canvas with the
          word "Fei" in green, so the colours are literal values rather than
          tokens. */}
      <div className="flex min-h-screen w-full items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl text-[#00ff00]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
