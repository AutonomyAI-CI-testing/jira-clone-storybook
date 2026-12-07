import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page, deliberately outside the `__main` layout so it renders
 * with no header, sidebar or theme chrome. The colours are written as
 * literals rather than semantic tokens, because the page must keep its own
 * colours whatever theme the visitor has selected: `white` and `black` come
 * from `tailwind.config.js`, and the red is the palette value declared on
 * `:root` in `app.css` (the semantic `text-font-danger` follows the active
 * theme and would wash out against a white page in the dark themes).
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
