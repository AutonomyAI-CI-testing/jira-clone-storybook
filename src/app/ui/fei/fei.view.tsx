export const FeiView = () => {
  return (
    <div className="flex h-full bg-white flex-center">
      {/* The page is white in every theme, so its colors are fixed too: a
          theme-varying red (--color-font-danger) turns pale in dark themes
          and would lose contrast against this background. */}
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
