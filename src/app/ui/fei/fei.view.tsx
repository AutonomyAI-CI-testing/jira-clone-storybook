// Standalone page: a plain white surface with the name centred on it.
// The fixed white background and the palette red are deliberate — the page
// is asked to look the same in every theme, so it uses the raw `white`
// colour declared in tailwind.config.js and a palette red rather than the
// theme-driven semantic tokens, which would repaint it in dark/lava/lime/barbie.
export const FeiView = () => {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
