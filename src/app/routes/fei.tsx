import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: a plain white canvas with a single centered word.
// It sits outside the main layout on purpose, so no header or sidebar
// is rendered around it.
// It keeps a fixed palette instead of the theme tokens, so it looks the same
// in every theme: white canvas, red wordmark. The red is pinned to the Red700
// step of the palette because the semantic red text token flips to a pale
// salmon in the dark themes, which would not read as red on a white canvas.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-6xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
