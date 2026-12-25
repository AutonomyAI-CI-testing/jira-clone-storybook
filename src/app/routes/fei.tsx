import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Deliberately theme-independent: a plain white page with a single word
// centered on it, the same in every theme. The red is the palette's Red600
// taken directly rather than through a semantic alias, because the semantic
// reds flip to their pale dark-theme steps and would wash out on this page's
// fixed white background.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
