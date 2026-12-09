import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone, theme-independent page: always a white background with a single
// red word, so it deliberately uses literal colours instead of the semantic
// elevation/font tokens (which flip with the active theme). `--Red600` is a
// palette primitive, so it is the same red in every theme.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
