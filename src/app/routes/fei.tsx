import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

/**
 * Standalone page: white canvas, a single red word centered.
 * Deliberately outside the `__main` layout (no header, no navigation) and
 * theme-independent, so the white background stays white in every theme.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      {/*
       * A literal red from the repo's own palette (Red600, the value the design
       * system names as "danger") rather than the semantic `text-font-danger`
       * token: this page is intentionally theme-independent, and that token
       * resolves to a pale Red300 on the four dark themes, which would leave
       * the word barely legible on the fixed white canvas.
       */}
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
