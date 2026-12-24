import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* The splash is always black, so it declares the dark surface it sits on
          and the semantic roles resolve to their dark-theme values. */}
      <div className="dark flex min-h-screen items-center justify-center bg-black">
        <h1 className="font-primary-black text-8xl text-font-success">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
