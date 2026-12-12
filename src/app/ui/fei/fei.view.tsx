// Standalone page: the name centred on a plain white surface.
// The white and the palette red are fixed on purpose, so the page looks the
// same in every theme instead of being repainted by the semantic tokens.
export const FeiView = () => {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};
