import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: registered outside the __main layout so no header, sidebar
// or navigation is rendered. The background and text colour are fixed rather
// than taken from the semantic tokens, so the page looks the same in every
// theme instead of following the selected one.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
