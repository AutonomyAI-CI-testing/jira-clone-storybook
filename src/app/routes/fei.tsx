import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: deliberately outside the main layout (no header, no
// sidebar) and outside the theme system, so the ground stays white in every
// theme. The wordmark takes a fixed palette red for the same reason: the
// theme-aware text-font-danger alias washes out against a white ground in the
// dark themes.
export default function FeiRoute() {
  return (
    <main className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </main>
  );
}
