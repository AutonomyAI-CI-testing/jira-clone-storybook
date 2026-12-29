import { Outlet } from "react-router";

/**
 * The projects route renders a single full-screen splash: a black page with
 * the word "Fei" centered in large green type and nothing else.
 *
 * The <Outlet /> is kept so the nested create project route still renders
 * its panel over the splash.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-8xl text-[#00ff00]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
