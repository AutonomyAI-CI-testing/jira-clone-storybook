import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Intentionally theme-agnostic: absolute white, black and red so the page looks
// the same whichever theme the app is in.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen bg-white flex-center">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
