import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: a white surface with a single word centered on it.
 * It renders outside the main layout on purpose (no header, no sidebar),
 * and uses literal white/black and a raw palette red rather than the themed
 * semantic aliases, so it looks the same in every theme: the dark, lava and
 * barbie themes swap `--color-font-danger` for a pale red that would be
 * unreadable on a surface that is always white.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <span className="font-primary-black text-5xl text-[var(--Red600)]">
        Fei
      </span>
    </div>
  );
}
