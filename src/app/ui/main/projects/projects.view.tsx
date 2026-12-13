import { Outlet } from "react-router";

/**
 * Full-page splash. It replaces the projects list with a single centred word on
 * a black background. The black is a literal (no token is black); the green is
 * the token that stays a true green on black in every theme
 * (--Green600 on light, --Green500 on the dark skins).
 *
 * The splash measures itself against the viewport (min-h-screen) so it fills
 * the page on its own, without depending on an ancestor being full height.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-icon-accent-green">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
