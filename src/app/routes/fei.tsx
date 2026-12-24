import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page with no app chrome. It deliberately opts out of the theme
// tokens: the request is a white surface with a red word in every theme. No
// token can do that — `--color-font-danger` and `--color-icon-accent-red` both
// turn pale in the dark themes — so the surface and the word are fixed values.
export default function FeiRoute() {
  return (
    <main className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </main>
  );
}
