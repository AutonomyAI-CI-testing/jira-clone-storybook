// Standalone splash page: nothing but the word "Fei", centered on a white
// background. It deliberately sits outside the `__main` layout so no header,
// sidebar or session is involved.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
