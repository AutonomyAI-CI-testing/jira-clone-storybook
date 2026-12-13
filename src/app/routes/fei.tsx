import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: white canvas, a single centred word.
export default function FeiRoute() {
  return (
    <main className="grid h-full place-items-center bg-white text-black">
      <h1 className="font-primary-black text-5xl">Fei</h1>
    </main>
  );
}
