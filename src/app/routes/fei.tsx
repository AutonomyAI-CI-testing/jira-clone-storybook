import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: plain white canvas with a single centered word.
// Deliberately outside the __main layout, so no header or sidebar renders,
// and theme-independent rather than token-driven: the surface stays white in
// every theme, so the text keeps a fixed colour from the red ramp (Red600 is
// the light theme's danger red) instead of a per-theme semantic token.
export default function FeiRoute() {
  return (
    <div className="flex h-full min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
