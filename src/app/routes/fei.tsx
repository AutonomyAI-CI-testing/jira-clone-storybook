import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page with a single word in the middle of the screen.
 *
 * It is intentionally outside the `__main` layout: the request is for a page
 * that shows the word and nothing else, so the app header, sidebar and the
 * session redirect the layout adds do not belong here.
 *
 * The ground and the word are fixed colours rather than the theme tokens
 * (`bg-elevation-surface` / `text-font` / `text-font-danger`), so the page looks
 * the same in every theme, dark included. The white is the one the request
 * asked for; the red is the palette's danger-text red (`--Red800`), the red the
 * design system designates for text, pinned instead of read from the theme
 * because the theme's red turns pale on a ground that stays white.
 */
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[color:var(--Red800)]">
        Fei
      </h1>
    </main>
  );
}
