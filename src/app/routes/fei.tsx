import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page rendered outside the main layout, so it has no header
// and no navigation: only the centred wordmark.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
