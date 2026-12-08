// Standalone page: plain white canvas with a single centered word.
// Kept outside the __main layout so nothing else (header, sidebar) renders.
// The `light` class pins the palette so the page keeps its white background
// and red word whatever theme the app is in.
export default function FeiRoute() {
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
