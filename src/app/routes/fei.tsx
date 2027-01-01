import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: deliberately independent from the theme classes, so the
// surface stays white and the type stays red in all six themes. That is why
// the red is the palette step the `font-danger` token points at in the light
// theme (--Red800): the semantic token resolves to a pale red in the dark,
// lava and barbie themes, which would be unreadable on this fixed white page.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
