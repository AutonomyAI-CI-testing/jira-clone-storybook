import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// A deliberately plain page: a white canvas with a single centered word.
// The colours are literal (`bg-white` / `text-black`) rather than the
// elevation and font tokens, because this page must stay white on black
// whatever theme is active.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-black">Fei</h1>
    </main>
  );
}
