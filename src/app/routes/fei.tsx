import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      {/* Literal red (the design system's Red600) rather than a theme token:
          this page stays white in every theme, so a token that swaps per theme
          would wash out to a pale red here. */}
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </main>
  );
}
