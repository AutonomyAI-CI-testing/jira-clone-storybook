import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/*
        Deliberately theme-independent: this screen is always black with green
        type, so it uses the raw palette and Tailwind's `black` rather than a
        semantic token that each theme re-declares.
      */}
      <div className="grid h-full flex-1 place-items-center bg-black">
        <h1 className="font-primary-black text-7xl text-[var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
