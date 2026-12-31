// Standalone page: a white background with the word "Fei" centered in large red
// type, and nothing else. It sits outside the __main layout on purpose, so it
// carries no header, sidebar or other app chrome, and it fixes its own colors
// rather than following the theme, so it looks the same in all six of them.
//
// The red is the app's own --Red800 step (the light-theme value of
// --color-font-danger). It is referenced as the raw ramp variable rather than
// the semantic token on purpose: the semantic token turns into a pale Red300 in
// dark, lava and lime, which would wash out on the always-white background,
// while the raw step keeps the same red in every theme.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <span className="font-primary-black text-5xl text-[var(--Red800)]">
        Fei
      </span>
    </div>
  );
}
