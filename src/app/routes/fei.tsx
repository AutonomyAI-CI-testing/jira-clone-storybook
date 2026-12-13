import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: white canvas, a single centred word.
// The canvas stays white in every theme, so the word uses the theme-stable
// red token (icon-danger) rather than font-danger, which turns pale on dark.
export default function FeiRoute() {
  return (
    <main className="grid h-full place-items-center bg-white text-icon-danger">
      <h1 className="font-primary-black text-5xl">Fei</h1>
    </main>
  );
}
