// Standalone page outside the app shell: a white canvas with "Fei" centered on it.
// The colours are literal on purpose — this page stays white with red text in
// every theme, so it does not use the semantic colour tokens.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[#ff0000]">Fei</h1>
    </main>
  );
}
