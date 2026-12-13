import { Outlet } from "react-router";

/**
 * Full-screen page: a black canvas with the product name centred on it.
 *
 * Its colours are written outside the theme tokens on purpose — the page is
 * identical in every theme, so it must not follow the --color-* layer (which
 * would turn the text pink in the dark skins and dark green in the light one).
 * --Green600 is the palette green.
 */
export const FeiView = (): JSX.Element => {
  return (
    <>
      <main className="flex w-full flex-1 items-center justify-center bg-black">
        <h1 className="font-primary-black text-8xl leading-none text-[color:var(--Green600)]">
          Fei
        </h1>
      </main>
      {/* Nested routes (/projects/new) mount their dialog from here. */}
      <Outlet />
    </>
  );
};
