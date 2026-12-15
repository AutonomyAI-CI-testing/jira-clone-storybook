// Standalone page: white canvas, a single centered word. Deliberately outside
// the __main layout so no header, sidebar or theme surface is rendered.
// The canvas is always white, so the word uses palette primitives rather than
// the semantic --color-* tokens: those flip with the theme and would wash out
// on a white background.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl leading-none text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
