import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <main className="grid flex-1 place-items-center bg-black">
        <h1 className="font-primary-black text-6xl text-font-danger">Fei</h1>
      </main>
      <Outlet />
    </>
  );
};
