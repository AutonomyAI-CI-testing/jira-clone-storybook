// A deliberately plain page: a white canvas with the word "Fei" centred on it.
// It is specified as a fixed white-and-red artwork, so it deliberately opts out
// of the themes: the semantic tokens are theme-aware, and the surface and font
// ones would follow the active theme instead of staying put. `white` is a
// literal the Tailwind theme declares; the red is the palette's Red600 step
// (#e34935), the same red the app uses for its danger icon and border tokens.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </main>
  );
}
