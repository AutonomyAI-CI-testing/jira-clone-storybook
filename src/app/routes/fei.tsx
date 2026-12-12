import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// A bare page: white canvas, one word centered, nothing else.
// The colours are fixed rather than themed on purpose, so the page keeps its
// white canvas and readable contrast whichever theme the app is set to.
export default function FeiRoute() {
  return (
    <main className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </main>
  );
}
