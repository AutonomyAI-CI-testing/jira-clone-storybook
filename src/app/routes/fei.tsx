import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      {/* Fixed palette values, not theme roles: this page stays white with
          red type in every theme, so it uses the raw --Red600 primitive. */}
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
