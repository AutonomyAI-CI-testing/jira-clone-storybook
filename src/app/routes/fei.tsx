// Standalone page outside the main layout: no header, no sidebar.
// Text color uses the red primitive (not --color-font-danger) because the
// background is fixed white: the semantic token resolves to a pale salmon in
// the dark and lava themes, which would not read on white.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
