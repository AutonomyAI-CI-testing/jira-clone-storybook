/**
 * The projects page in its bare form: a black screen with "Fei" centered in
 * large red type, and nothing else. Rendered at /projects instead of the
 * project list.
 */
export const FeiView = (): JSX.Element => {
  return (
    <main className="flex h-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-[20vw] leading-none text-[color:var(--Red500)]">
        Fei
      </h1>
    </main>
  );
};
