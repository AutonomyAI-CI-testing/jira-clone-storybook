import { Outlet } from "react-router";

// The projects index is a placeholder screen: a black canvas with the "Fei"
// wordmark centered on it. The outlet stays so /projects/new still opens.
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-[var(--Green600)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
