import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
        {/* The theme palette has no standalone green for text, so the wordmark
            uses the app's Green600 token value directly. */}
        <h1 className="font-primary-black text-8xl text-[#22a06b]">Fei</h1>
      </div>
      <Outlet />
    </>
  );
};
