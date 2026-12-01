// Standalone page: white canvas with a single centered word.
// Deliberately theme-independent (fixed white background and red word), so it
// renders the same under every theme class set on the root element. The red is
// the light-theme palette red rather than --color-font-danger, whose dark-theme
// value (Red300) is too light to read on a fixed white canvas.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
