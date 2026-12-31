// Standalone page: a white canvas with the word "Fei" centered on it.
// It renders outside the app shell on purpose — no header, no sidebar, and
// literal colours (not theme tokens) so it stays white/red in every theme.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[#ff0000]">Fei</h1>
    </main>
  );
}
