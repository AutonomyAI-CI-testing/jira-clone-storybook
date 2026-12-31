import { Outlet } from "react-router";

/**
 * A single full-screen wordmark: a black background with only "Fei" centered on
 * it. The app header is left off this route by the `handle` the projects route
 * module exports.
 *
 * Black and Green400 are used directly on purpose. The page opts out of the
 * theme (its background is black in every theme, so no semantic surface token
 * applies), and `--color-font-success` is too dark to read against it.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-black">
      <div className="flex flex-1 items-center justify-center">
        <h1 className="text-center font-primary-black text-[clamp(6rem,22vw,20rem)] leading-none text-[var(--Green400)]">
          Fei
        </h1>
      </div>
      <Outlet />
    </div>
  );
};
