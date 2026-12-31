// Standalone page: white background, only the word "Fei" centred in red.
// Deliberately outside the __main layout so no header, sidebar or navigation
// chrome is rendered around it.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-font-danger">Fei</h1>
    </main>
  );
}
