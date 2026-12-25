import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-font-success">Fei</h1>
      {/* Keeps the create-project panel route (/projects/new) mounted. */}
      <Outlet />
    </div>
  );
};
