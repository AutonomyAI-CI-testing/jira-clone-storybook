import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    // Fixed to the viewport so the page covers the app header too: the screen
    // shows nothing but the wordmark.
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-font-success">Fei</h1>
      {/* Keeps the /projects/new child route rendering. */}
      <Outlet />
    </div>
  );
};
