import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone splash page. It deliberately sits outside the `__main` layout so
 * it renders on its own: no header, no sidebar, no theme-dependent chrome.
 * The white surface and black type are fixed rather than token-driven, because
 * the page must stay white/black in every one of the app's themes.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </div>
  );
}
