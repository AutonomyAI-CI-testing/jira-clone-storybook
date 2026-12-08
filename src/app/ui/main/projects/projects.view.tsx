import { Outlet, useLocation } from "react-router";

const PROJECTS_PATH = "/projects";

// This route is also the layout for its child routes (e.g. `/projects/new`),
// which render on their own, so the placeholder is scoped to `/projects`.
export const ProjectsView = (): JSX.Element => {
  const { pathname } = useLocation();

  if (pathname !== PROJECTS_PATH) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-[color:var(--Green600)]">
        Fei
      </h1>
    </div>
  );
};
