// Standalone page: white background, the word "Fei" centred, nothing else.
// The page keeps its white background in every theme, so the red is pinned to
// the palette value (Red600) instead of a themed token, which would turn pale
// in dark mode.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-white">
      <p className="font-primary-black text-8xl text-[var(--Red600)]">Fei</p>
    </main>
  );
}
