import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* Full-page splash: this screen shows the wordmark and nothing else, so
          the layer sits above the app shell (header included). */}
      <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl leading-none text-font-success">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
