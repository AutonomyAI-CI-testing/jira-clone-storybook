// Standalone page: a plain white screen with the word "Fei" centered in it.
// Colors are intentionally literal here — the page must stay white in every
// theme, so it opts out of the semantic elevation/font tokens. The red comes
// from the palette ramp, which is declared once and never theme-swapped.
export const FeiView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
