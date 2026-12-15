import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  // Fixed white surface and a fixed red on purpose: this page is meant to look
  // the same in every theme, and the theme-aware danger red turns pale against
  // white in the dark themes.
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#ae2a19]">Fei</h1>
    </div>
  );
}
