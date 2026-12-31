import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: nothing but the word, centered on a white background.
// It sits outside the main layout on purpose, so no header or sidebar shows.
// The page is deliberately theme-independent, so the red is pinned to the
// palette step rather than the semantic token: --color-font-danger turns pale
// (--Red300) under the dark, lava and lime themes, which would vanish on this
// always-white background.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl leading-none text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
