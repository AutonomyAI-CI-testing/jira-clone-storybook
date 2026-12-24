import { Outlet } from "react-router";

// The projects route is a full-bleed surface: it covers the app header so the
// page shows nothing but the wordmark.
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-[color:var(--Green600)]">
        Fei
      </h1>
      <Outlet />
    </div>
  );
};
