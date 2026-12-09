import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone, theme-independent page: always white with a single black word,
// so it deliberately uses the literal `white`/`black` palette entries instead
// of the semantic elevation/font tokens (which flip with the active theme).
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </div>
  );
}
