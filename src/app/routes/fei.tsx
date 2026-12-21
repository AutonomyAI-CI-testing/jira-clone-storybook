// Standalone page: the brand word alone, centred on a white surface.
// Both colours are fixed rather than themed on purpose: the surface stays white
// in every theme, so the word uses the palette's Signal Red directly instead of a
// theme alias (which would resolve to a pale red that is unreadable on white).
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
