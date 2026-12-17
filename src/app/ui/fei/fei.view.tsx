export const FeiView = (): JSX.Element => {
  // Deliberately theme-independent: the raw palette variable and the literal
  // white instead of the semantic surface/font tokens, so the page looks the
  // same in every theme.
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl leading-none text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
};
