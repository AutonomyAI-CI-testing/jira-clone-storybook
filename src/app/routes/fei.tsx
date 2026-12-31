// Standalone page: a white canvas with the word "Fei" centered on it.
// It renders outside the app shell on purpose — no header, no sidebar.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </main>
  );
}
