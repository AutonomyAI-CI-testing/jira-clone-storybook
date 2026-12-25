import { Outlet } from "react-router";

/**
 * The projects page is a full-screen surface: a black page with the product
 * name centered on it and nothing else on it. The app header is left out on
 * this route too (see MainLayout).
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-black">
      <h1 className="font-primary-black leading-none text-[clamp(3rem,15vw,12rem)] text-font-success">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
