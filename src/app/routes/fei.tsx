import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: it sits outside the `__main` layout on purpose, so no
// header, sidebar or other app chrome is rendered around it.
//
// Colours are literals rather than semantic tokens: the page is deliberately
// white with red type in every theme, and the themed `--color-font-danger`
// goes pale on white in dark mode. `--Red600` is the raw accent red ramp.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="text-center font-primary-black text-5xl text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
