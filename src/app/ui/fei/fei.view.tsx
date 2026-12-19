// Standalone page: a white full-screen surface with the red wordmark centred.
// It intentionally uses the `white` entry declared in `tailwind.config.js` and
// the `--Red600` palette primitive instead of the semantic theme tokens: the
// page keeps the same appearance in every theme, so the red must not be
// remapped by the active theme class.
export const FeiView = (): JSX.Element => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
};
