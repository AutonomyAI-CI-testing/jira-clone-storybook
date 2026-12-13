// Standalone page: a single word centred on a white canvas, with no app chrome.
// The colours are palette primitives rather than semantic theme tokens, because
// the page is deliberately theme-independent: --color-font-danger turns pale
// pink on dark/lava/lime and would wash out against this always-white canvas.
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-8xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
