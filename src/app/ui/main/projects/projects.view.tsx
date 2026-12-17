import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* The page is a black surface in every theme, so it carries the dark
          theme's tokens and the word picks up the green that is legible on it. */}
      <div className="dark grid flex-1 place-items-center bg-black">
        <h1 className="font-primary-black text-5xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
