import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

/**
 * Standalone page with nothing but the word "Fei" centred on a white canvas.
 * It sits outside the main layout so no header or sidebar renders around it,
 * and it fixes its own white/red colours so it looks the same in every theme.
 * The red is the design system's Red600, taken from the palette rather than a
 * semantic token on purpose: the semantic `font-danger` shifts to a pale red in
 * the dark themes, which would wash out against this page's fixed white canvas.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-6xl leading-none text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
