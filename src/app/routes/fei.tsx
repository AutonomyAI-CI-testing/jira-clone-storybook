import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <main className="flex h-full min-h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-6xl text-[var(--Red700)]">Fei</h1>
    </main>
  );
}
