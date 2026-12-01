// Standalone page: white canvas with a single centered word.
// Deliberately theme-independent (fixed white/black), so it renders the same
// under every theme class set on the root element.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
