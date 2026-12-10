/**
 * Full-screen splash: a black page showing only "Fei" in green, centered and large.
 * Rendered as a fixed layer so it covers the app header too, leaving nothing
 * else on screen.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black">
      <h1 className="font-primary-black text-9xl text-[var(--Green600)]">Fei</h1>
    </div>
  );
};
