export const FeiView = (): JSX.Element => {
  return (
    <div className="flex h-full bg-white flex-center">
      {/* The page is white in every theme, so the red is pinned to the
          palette's danger-text value rather than the themed --color-font-danger,
          which resolves to a pale red in the dark skins and would lose contrast here. */}
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
};
