import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    // The page is a single full-bleed statement: a black surface with one word on
    // it. It is fixed so it also covers the app header (z-10), which would
    // otherwise be the only other thing on the page. The Outlet stays so the
    // nested /projects/new panel route still has somewhere to render.
    <div className="fixed left-0 top-0 z-20 flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-[var(--Green600)]">Fei</h1>
      <Outlet />
    </div>
  );
};
