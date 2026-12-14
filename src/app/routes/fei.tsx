// This page keeps its white background in every theme, so its text colour is
// pinned to the palette's own red instead of the theme's `text-font-danger`,
// which resolves to a pale red on dark, lava and lime and would not read here.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-6xl text-[var(--Red800)]">Fei</h1>
    </main>
  );
}
