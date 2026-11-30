// Standalone page: a plain white surface with the word "Fei" centred on it.
// It deliberately sits outside the __main layout (no header, no sidebar) and
// keeps its own fixed palette instead of the theme tokens, so it looks the same
// in every theme. The red is the palette's Red800 -- the red the light theme
// uses for red text -- rather than the semantic font-danger token, which turns
// pale in the dark theme and would wash out on this always-white surface.
export default function FeiRoute() {
  return (
    <main className="grid h-full w-full place-items-center bg-white">
      <h1 className="font-primary-black text-8xl text-[color:var(--Red800)]">
        Fei
      </h1>
    </main>
  );
}
