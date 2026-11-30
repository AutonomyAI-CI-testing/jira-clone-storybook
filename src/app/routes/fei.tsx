// Standalone page: a plain white surface with the word "Fei" centred on it.
// It deliberately sits outside the __main layout (no header, no sidebar) and
// keeps its own literal white/black palette instead of the theme tokens, so it
// looks the same in every theme.
export default function FeiRoute() {
  return (
    <main className="grid h-full w-full place-items-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </main>
  );
}
