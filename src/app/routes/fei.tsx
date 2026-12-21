// Standalone page that lives outside the main layout on purpose: no header,
// no sidebar, nothing but the word itself on a plain white background.
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
