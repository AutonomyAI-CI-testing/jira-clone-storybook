// Deliberately theme-independent: a plain white page with a single word on it,
// so the background and text colour are fixed rather than token-mapped.
export default function FeiRoute() {
  return (
    <main className="grid min-h-screen place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
