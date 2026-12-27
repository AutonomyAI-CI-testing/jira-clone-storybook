// Standalone page: a plain white surface with a single centered word.
// Kept outside the `__main` layout so no header, sidebar or chrome is shown.
// The surface and the word's colour are fixed literals on purpose: the page
// stays white with red text in every theme, so a theme-aware semantic token
// (which flips to a light red in dark mode) would wash out against it.
export default function FeiRoute() {
  return (
    <main className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-[clamp(4rem,18vw,14rem)] leading-none text-[#e34935]">
        Fei
      </h1>
    </main>
  );
}
