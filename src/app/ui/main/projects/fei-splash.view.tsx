// The projects route shows this splash instead of the projects list: a black
// screen with the word "Fei" centred on it, and nothing else.
//
// The route also exports `handle = { fullPage: true }`, which keeps the shell
// header out of the page (see main.layout.tsx).
//
// The colours are fixed rather than themed, so the screen reads the same under
// light, dark, lava, lime and barbie: the surface is the palette's true black
// and the word the palette's Green500.
export const FeiSplashView = (): JSX.Element => {
  return (
    <div className="grid h-full w-full place-items-center bg-black">
      <h1 className="font-primary-black text-5xl leading-none text-[color:var(--Green500)]">
        Fei
      </h1>
    </div>
  );
};
