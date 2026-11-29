// A standalone, deliberately plain page: white background, the word "Fei"
// centred in large red type. It sits outside the main layout on purpose, so
// it renders with no header, sidebar or navigation of its own.
//
// The colours are literal on purpose: the page is always white, so a
// theme-aware token would swap this red for a pale salmon in the dark themes
// and stop reading as red.
export default function FeiRoute() {
  return (
    <main className="flex h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[#e34935]">Fei</h1>
    </main>
  );
}
