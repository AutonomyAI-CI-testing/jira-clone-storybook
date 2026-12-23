import { Outlet } from "react-router";

/**
 * The projects index is a standalone splash screen: a full-bleed black
 * surface with a single word centred in it. It renders no chrome of its own,
 * which is why the main layout keeps the header off this route.
 *
 * The outlet is kept so the nested "new project" route still resolves when it
 * is opened directly by its URL.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        {/* No type token reaches this scale, so the size is set against the
            viewport and clamped: it fills the screen on a desktop and stays
            inside it on a phone. */}
        <h1 className="text-center font-primary-black text-[clamp(6rem,16vw,16rem)] leading-none text-font-success">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
