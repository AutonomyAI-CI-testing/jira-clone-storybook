import { Outlet } from "react-router";

/**
 * The projects page is a single black screen with the "Fei" wordmark centred
 * on it. The colours are written literally on purpose: no semantic theme
 * token expresses a black page with red type.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex flex-grow flex-center bg-black">
      <h1 className="font-primary-black text-8xl text-[color:var(--Red500)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
