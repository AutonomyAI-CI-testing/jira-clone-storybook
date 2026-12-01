import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  // The projects page shows the wordmark and nothing else.
  return (
    <>
      <div className="flex h-full w-full items-center justify-center bg-black">
        {/* Raw palette green: the semantic green turns mint in dark themes. */}
        <h1 className="font-primary-black text-5xl text-[var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
