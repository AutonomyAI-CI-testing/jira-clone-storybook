// Deliberately outside the app shell: a bare page with one word on it.
// The colours are fixed rather than theme-semantic so the page reads the same
// in every theme (light, dark, lava, lime, barbie): white surface, red word.
// --Red700 is the palette's danger red, so no raw hex is involved.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
