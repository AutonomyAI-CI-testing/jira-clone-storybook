import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      {/* Fixed palette red (Red600) rather than a theme token: this page keeps
          a literal white background, so the word must stay the same red in
          every theme instead of following the theme's font-danger shade. */}
      <h1 className="font-primary-black text-9xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </main>
  );
}
