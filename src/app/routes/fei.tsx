import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  const tags = {
    charset: "utf-8",
    viewport: "width=device-width,initial-scale=1",
    title: "Fei",
  };

  return Object.entries(tags).map(([name, content]) => ({ name, content }));
};

// Standalone page: plain white surface with the wordmark centered on it.
// It deliberately opts out of the theme tokens so it looks identical in every
// theme (light, dark, lava, lime, barbie): the surface stays white, so the
// wordmark uses the fixed red from the palette rather than a semantic token
// that would flip to a pale red on white in the dark themes.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
