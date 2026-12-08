// Standalone page: plain white canvas with a single centered word.
// Kept outside the __main layout so nothing else (header, sidebar) renders.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
