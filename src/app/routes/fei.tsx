import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page, deliberately rendered outside the app shell (`routes/__main.tsx`):
// no header, no sidebar, no theme tokens. Colours are fixed rather than themed —
// `bg-white` from tailwind.config.js, and the palette's danger red (`--Red700`) — so
// the page looks the same in every theme. The red is a literal on purpose: the
// semantic `text-font-danger` resolves to a pale red in the dark themes, which would
// not be legible on this page's fixed white canvas.
export default function FeiRoute() {
  return (
    <main className="flex h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#ca3521]">Fei</h1>
    </main>
  );
}
