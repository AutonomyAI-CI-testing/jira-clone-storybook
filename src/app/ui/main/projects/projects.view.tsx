import { Outlet } from "react-router";

// The projects page is a stand-alone splash: a black page with the product
// name centred in large green type, and nothing else on it. The `new` child
// route still renders through the outlet, so creating a project keeps working.
export const ProjectsView = (): JSX.Element => {
  return (
    <>
      <main className="flex w-full flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-8xl text-[var(--Green700)]">
          Fei
        </h1>
      </main>
      <Outlet />
    </>
  );
};
