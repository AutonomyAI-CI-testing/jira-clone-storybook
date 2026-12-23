/**
 * Standalone page showing only the word "Fei" centered on a white surface.
 * It renders outside the main layout on purpose, so no header or sidebar
 * surrounds it.
 *
 * The surface and the text colour are fixed rather than read from the theme
 * tokens: the page is meant to look the same in every theme, so the red is the
 * palette's red (--Red600) and not a semantic role that resolves to a pale
 * tint on the dark themes.
 */
export const FeiView = () => {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
