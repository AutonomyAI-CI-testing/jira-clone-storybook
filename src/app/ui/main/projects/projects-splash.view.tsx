/**
 * The /projects index shows nothing but the "Fei" wordmark: a full-bleed black
 * screen. It is positioned over the whole viewport so the app header stays out
 * of the way and the page reads as a single centred line.
 */
export const ProjectsSplashView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-font-success">Fei</h1>
    </div>
  );
};
