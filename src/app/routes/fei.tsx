// A standalone, deliberately plain page: white background, the word "Fei"
// centred in large black type. It sits outside the main layout on purpose, so
// it renders with no header, sidebar or navigation of its own.
export default function FeiRoute() {
  return (
    <main className="flex h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </main>
  );
}
