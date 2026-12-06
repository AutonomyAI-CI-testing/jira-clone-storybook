import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: a white canvas holding the single word "Fei".
// It sits outside the app shell on purpose, so nothing else renders with it.
//
// The page is pinned to the light theme so its white canvas and red text stay
// the same in every app theme, and it still reads its colours from tokens.
export default function FeiRoute() {
  return (
    <main className="light grid h-full place-items-center bg-elevation-surface">
      <h1 className="font-primary-black text-8xl text-font-danger">Fei</h1>
    </main>
  );
}
