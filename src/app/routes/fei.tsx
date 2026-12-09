// Standalone page, deliberately outside the app shell (no header, sidebar or
// theme chrome): a plain white canvas with a single word centred in it.
// White and black are pinned instead of using the elevation/font tokens so the
// page stays white with black text whichever theme is selected.
export default function FeiRoute() {
  return (
    <div className="flex-center flex min-h-screen bg-white">
      <span className="font-primary-black text-8xl text-black">Fei</span>
    </div>
  );
}
