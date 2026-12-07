import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  // Full-viewport takeover: this page shows nothing but the centred word.
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-[10rem] leading-none text-[color:var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
