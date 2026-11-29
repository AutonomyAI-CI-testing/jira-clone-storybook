// Standalone page: nothing but the word "Fei", centered on a white background.
// Deliberately kept outside the main layout so no app chrome is rendered.
// The colours are fixed rather than theme tokens so the page looks the same —
// and stays legible — in every one of the app's six themes.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#ca3521]">Fei</h1>
    </div>
  );
}
