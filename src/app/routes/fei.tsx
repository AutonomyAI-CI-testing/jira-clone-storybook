// Standalone page: a plain white canvas with a single word centered on it.
// The wrapper is pinned to the light theme because the canvas is always white:
// the themed text colors would lose contrast against it in a dark theme.
export default function FeiRoute() {
  return (
    <div className="light grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-8xl text-font-danger">Fei</h1>
    </div>
  );
}
