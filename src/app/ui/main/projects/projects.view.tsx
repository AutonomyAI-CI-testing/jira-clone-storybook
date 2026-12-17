import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    // Fixed so the splash covers the app shell: this route shows only "Fei".
    <div className="fixed inset-0 z-50 grid place-items-center bg-black">
      <h1 className="font-primary-black text-5xl text-font-success">Fei</h1>
      <Outlet />
    </div>
  );
};
