import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* The projects page is a single black screen showing the "Fei" wordmark. */}
      <div className="fixed inset-0 z-40 grid place-items-center bg-black">
        <h1 className="font-primary-black text-8xl text-[#00ff00]">Fei</h1>
      </div>
      {/* Kept so the nested /projects/new panel route still renders. */}
      <Outlet />
    </>
  );
};
