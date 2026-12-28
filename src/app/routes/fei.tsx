// Standalone page: a single centred word on a white background.
// The page is deliberately theme-independent (fixed white surface), so its
// colour is pinned too: the semantic font-danger token turns pale in the dark
// themes, which would not read on this fixed white background.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
