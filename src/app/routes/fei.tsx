// Standalone page: a white canvas with the product name centered, nothing else.
// Both colours are fixed palette tokens rather than theme tokens, so the page
// stays white with red text whichever of the six themes is active.
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
