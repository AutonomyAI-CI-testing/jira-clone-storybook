import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: a plain white canvas with the word "Fei" centered.
// It deliberately sits outside the `__main` layout so no app chrome renders.
export default function FeiRoute(): JSX.Element {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-font-danger">Fei</h1>
    </main>
  );
}
