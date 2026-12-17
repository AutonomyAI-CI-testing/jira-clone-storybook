export const FeiView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      {/* The page keeps a fixed white background, so the red is pinned to the
          palette's text red (Red800) rather than the theme-aware
          text-font-danger, which turns pale salmon in the dark and lime
          themes and would read wrong on white. */}
      <h1 className="font-primary-black text-7xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
};
