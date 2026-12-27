import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Deliberately theme-independent: the page is specified as white with black
// text, so it uses the white/black utilities instead of the elevation and font
// semantic tokens (which follow the active theme).
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
