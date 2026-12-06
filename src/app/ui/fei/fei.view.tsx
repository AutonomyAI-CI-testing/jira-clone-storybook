// Standalone page: a plain white screen with the word "Fei" centered in it.
// Colors are intentionally literal here — the page must stay white in every
// theme, so it opts out of the semantic elevation/font tokens.
export const FeiView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </div>
  );
};
