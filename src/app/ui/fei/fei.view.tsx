// Standalone page: a plain white canvas with a single word centered in it.
// The colors are fixed on purpose — the page stays white with the same red
// text in every theme, so it uses the raw palette values instead of the
// theme-dependent semantic tokens.
export const FeiView = (): JSX.Element => {
  return (
    <div className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
