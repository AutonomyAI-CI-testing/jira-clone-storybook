import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// A deliberately plain page: white background, one word, nothing else.
// Colors reference the raw palette values (declared once in :root and shared
// by every theme) rather than the themed surface/font aliases, so the page
// stays white with red text under every theme.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
