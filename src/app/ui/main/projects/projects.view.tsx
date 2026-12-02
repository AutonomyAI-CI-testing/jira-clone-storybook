import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="flex flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-5xl text-[color:var(--Green600)]">
          Fei
        </h1>
      </div>
      {/* The create-project panel is a child route of this page */}
      <Outlet />
    </>
  );
};
