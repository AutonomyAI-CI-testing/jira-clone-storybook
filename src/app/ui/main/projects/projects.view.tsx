import { Outlet, useOutlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  // This route is also the layout for /projects/new, so a matched child
  // route keeps rendering; the projects page itself is a single screen.
  const childRoute = useOutlet();

  if (childRoute) {
    return <Outlet />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-[#00ff00]">Fei</h1>
    </div>
  );
};
