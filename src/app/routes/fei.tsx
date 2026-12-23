import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: no app chrome, just the word on a white background.
export default function FeiRoute() {
  return (
    <main className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
