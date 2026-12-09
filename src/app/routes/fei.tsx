// Standalone page, deliberately outside the app shell (no header, sidebar or
// theme chrome): a plain white canvas with a single word centred in it.
// The white background and the red word are pinned to the raw palette instead of
// the semantic elevation/font tokens, so the page looks the same whichever
// theme is selected.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen bg-white flex-center">
      <span className="font-primary-black text-8xl text-[var(--Red600)]">
        Fei
      </span>
    </div>
  );
}
