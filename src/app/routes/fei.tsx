import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone splash page. It deliberately sits outside the `__main` layout so
 * it renders on its own: no header, no sidebar, no theme-dependent chrome.
 * The page also pins the light palette on itself (the `light` class), so its
 * white surface and red type look the same in every one of the app's themes
 * instead of flipping with the user's preference.
 */
export default function FeiRoute() {
  return (
    <div className="light flex h-full w-full items-center justify-center bg-elevation-surface">
      <h1 className="font-primary-black text-8xl text-font-danger">Fei</h1>
    </div>
  );
}
