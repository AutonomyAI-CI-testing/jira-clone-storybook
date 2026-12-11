import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: white canvas, one centered word. No layout, no chrome.
export default function FeiRoute() {
  return (
    <main className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </main>
  );
}
