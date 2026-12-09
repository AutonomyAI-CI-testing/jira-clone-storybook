// Standalone page: a plain white canvas with a single word centered in it.
// It uses palette primitives rather than semantic tokens on purpose, so the
// page stays white with the same red in every theme.
export const FeiView = (): JSX.Element => {
  return (
    <div className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
