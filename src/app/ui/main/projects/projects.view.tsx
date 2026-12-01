import { Outlet, useLocation } from "react-router";

export const ProjectsView = (): JSX.Element => {
  const { pathname } = useLocation();

  // Nested routes of /projects (the create-project panel) render as usual.
  if (pathname !== "/projects") {
    return <Outlet />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-icon-accent-green">
        Fei
      </h1>
    </div>
  );
};
