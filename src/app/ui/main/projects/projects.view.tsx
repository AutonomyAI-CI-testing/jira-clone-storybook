import { Outlet } from "react-router";

export const ProjectsView = (): JSX.Element => {
  return (
    <>
      {/* Deliberate one-off: this page is a black splash, so it sits outside
          the theme tokens. The colours come from the raw ramp (--Green600),
          which is declared once and not re-pointed per theme, so the splash
          looks the same in all five themes. z-30 stays under the
          create-project panel's z-50 portal. */}
      <div className="fixed inset-0 z-30 flex items-center justify-center bg-black">
        <h1 className="font-primary-black text-9xl leading-none text-[var(--Green600)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </>
  );
};
