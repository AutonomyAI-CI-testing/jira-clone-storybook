import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: a white canvas holding the single word "Fei".
// It sits outside the app shell on purpose, so nothing else renders with it.
export default function FeiRoute() {
  return (
    <main className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </main>
  );
}
