import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone splash page: a fixed white canvas with the wordmark centered on it.
// Deliberately outside the main layout (no header, no sidebar) and outside the
// theme tokens, so it reads the same white-on-red in every theme.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
