import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// A deliberately plain page: a white canvas with a single centered word.
// This page opts out of theming: the canvas is a literal white and the text
// is the palette's Alert Red (`--Red600`) rather than a semantic token,
// because the semantic danger font token flips to a pale red on dark themes
// and would sit unreadably on this permanently white canvas.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
