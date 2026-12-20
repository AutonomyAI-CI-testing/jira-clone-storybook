/**
 * The projects page in its bare form: a black screen with "Fei" centered in
 * large green type, and nothing else. Rendered at /projects instead of the
 * project list.
 *
 * The black and the green are raw palette values rather than semantic tokens:
 * they are fixed here on purpose, so the page reads the same under every theme.
 */
export const FeiView = (): JSX.Element => {
  return (
    <main className="flex h-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-[20vw] leading-none text-[color:var(--Green400)]">
        Fei
      </h1>
    </main>
  );
};
