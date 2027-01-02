import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page, deliberately outside the main layout so nothing but the
 * word is on screen. The white background and the red type are literal, not
 * semantic tokens: the page has to keep the same colours in every theme, and
 * `--color-font-danger` would turn light red on this white surface in dark
 * mode. The red is the palette's --Red700, the same one the system uses for
 * its boldest danger role.
 */
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#ca3521]">Fei</h1>
    </main>
  );
}
