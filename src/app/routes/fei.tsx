import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: no header, no sidebar, no data. It sits outside the
// __main layout so it renders on its own, and it pins white/red rather
// than the theme tokens because the page must stay white in every theme
// (the semantic tokens repaint for dark, lava, lime and barbie).
export default function FeiRoute() {
  return (
    <main className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-7xl text-[var(--Red700)]">Fei</h1>
    </main>
  );
}
