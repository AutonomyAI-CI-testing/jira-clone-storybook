export function FeiView() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      {/* The page keeps a white background in every theme, so the word uses the
          theme-independent red primitive to stay legible on it. */}
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
