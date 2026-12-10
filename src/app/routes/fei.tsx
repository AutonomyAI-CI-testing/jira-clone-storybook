import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: it sits outside the main layout on purpose, so no header or
 * sidebar is rendered. It is deliberately theme-independent: the background is
 * the palette's `white` and the text is the primitive `--Red600`, so the page
 * stays white with the same red in every theme. The semantic `text-font-danger`
 * would flip to the pale `--Red300` in the dark themes and lose contrast
 * against this always-white background.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
