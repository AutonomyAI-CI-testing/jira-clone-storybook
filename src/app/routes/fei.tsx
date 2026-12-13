// Standalone page: a single word centred on a white canvas, with no app chrome.
// Colours come from the raw palette primitives rather than the semantic theme
// tokens, so the page reads the same under every theme: --color-font-danger is
// Red800 on light but Red300 (a pale pink) on dark, lava and lime, which would
// wash out against the white canvas.
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-8xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
