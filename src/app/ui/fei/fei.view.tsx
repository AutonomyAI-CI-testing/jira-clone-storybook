// Standalone page: a plain white canvas with a single word centered in it.
// The colors are pinned on purpose — the page must stay white with red text
// in every theme, so it uses the palette primitives rather than the semantic
// tokens, which resolve differently per theme.
export const FeiView = (): JSX.Element => {
  return (
    <div className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
};
