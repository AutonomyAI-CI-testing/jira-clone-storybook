import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page with a single word in the middle of the screen.
 *
 * It is intentionally outside the `__main` layout: the request is for a page
 * that shows the word and nothing else, so the app header, sidebar and the
 * session redirect the layout adds do not belong here.
 *
 * The ground and the word are the literal white and black the request asked
 * for, not the theme tokens (`bg-elevation-surface` / `text-font`), so the page
 * looks the same in every theme, dark included.
 */
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
