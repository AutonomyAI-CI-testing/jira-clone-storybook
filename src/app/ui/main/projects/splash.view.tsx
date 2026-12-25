// The splash is deliberately outside the theme: it is a plain black screen
// with one green word, and the token contract has no black surface or
// splash-colour alias to point at. Everything else in the app keeps using
// the semantic tokens.
export const SplashView = (): JSX.Element => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-[var(--Green600)]">
        Fei
      </h1>
    </div>
  );
};
