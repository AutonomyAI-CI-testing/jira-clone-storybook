import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone placeholder screen: a white page with a single centered word.
 * It deliberately sits outside the `__main` layout (no header, sidebar or
 * theme) and uses literal white/black plus the raw `--Red700` ramp instead of
 * the semantic tokens, so it looks the same in every theme.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
