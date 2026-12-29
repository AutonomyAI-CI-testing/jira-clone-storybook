// Deliberately outside the app shell: a bare page with one word on it.
// The colours are literals rather than theme tokens so the page stays
// black-on-white in every theme (light, dark, lava, lime, barbie).
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
