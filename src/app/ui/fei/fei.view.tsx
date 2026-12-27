// This page is deliberately theme-independent: it always renders white on
// red, so it uses the palette variables directly instead of the theme-aware
// semantic tokens, which would repaint it in the dark and accent themes.
export const FeiView = () => {
  return (
    <div className="flex h-full flex-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
