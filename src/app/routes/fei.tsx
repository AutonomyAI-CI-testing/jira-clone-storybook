import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: a white canvas with the wordmark centred on it and
// nothing else. It sits outside the main layout so no header or chrome
// is rendered around it.
//
// Colour here is deliberately fixed rather than themed: the page is asked to
// be white and red in every theme, and the semantic colour roles all shift
// shade per theme (--color-font-danger turns salmon in dark mode, which is
// unreadable on this white canvas). The red is the palette's Red600, the same
// value the accent-red role resolves to in the light theme.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </main>
  );
}
