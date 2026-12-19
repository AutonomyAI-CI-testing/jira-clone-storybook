// A deliberately theme-independent page: the background and the title colour are
// fixed values, so the page reads the same under every theme instead of following
// the selected one.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-6xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
