import { Outlet } from "react-router";

/**
 * Full-page splash. It replaces the projects list with a single centred word on
 * a black background. The black is a literal (no token is black); the red is
 * the token that stays a true red on black in every theme
 * (--Red600 on light, --Red500 on the dark skins).
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full flex-1 items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-icon-accent-red">Fei</h1>
      <Outlet />
    </div>
  );
};
