import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: deliberately outside the main layout so nothing else
// renders around it. White, black and red are intentional literals here (not
// theme tokens) so the page stays white in every theme. The red is the ramp's
// Red600, the same red --color-icon-accent-red resolves to in the light theme.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl leading-none text-[#e34935]">
        Fei
      </h1>
    </main>
  );
}
