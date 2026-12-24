import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: no app shell, no header. Just the word on a white page.
// The palette is fixed on purpose, so the red is taken from the ramp
// (--Red700, the light theme's danger red) instead of the semantic
// --color-font-danger, which turns pale on this white background in the
// dark and lava themes.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl leading-none text-[var(--Red700)]">
        Fei
      </h1>
    </div>
  );
}
