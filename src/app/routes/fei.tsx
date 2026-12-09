import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: a plain white canvas with the word "Fei" centered.
 *
 * The background and the word's color are deliberately absolute (`bg-white`
 * plus the `--Red600` primitive) instead of the semantic elevation/font
 * tokens, because the design asks for a white page and a fixed red word in
 * every theme rather than a themed surface. It renders outside the `__main`
 * layout so nothing but the word is shown.
 */
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
