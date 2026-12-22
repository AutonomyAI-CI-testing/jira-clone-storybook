import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: a white sheet with the word "Fei" centred on it in red.
 * It deliberately sits outside the __main layout so no app chrome
 * (header, sidebar) is rendered around it, and it uses literal colours
 * rather than the theme tokens: the sheet stays white and the word stays
 * red whichever theme the rest of the app is set to.
 *
 * The red is the product's own --Red600 (#e34935), the same red the app uses
 * for danger icons and borders. --color-font-danger is not used here because
 * it is theme-aware and turns light in dark mode, which would not read on
 * this always-white sheet.
 */
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[#e34935]">Fei</h1>
    </main>
  );
}
