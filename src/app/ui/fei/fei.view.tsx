export function FeiView(): JSX.Element {
  // Fixed colours on purpose: this page stays white with red text in every
  // theme, so it deliberately does not use the themed semantic tokens.
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-7xl text-[#e34935]">Fei</h1>
    </main>
  );
}
