// Standalone page: deliberately outside the main layout so nothing else
// (header, sidebar, chrome) renders around it. Background and text stay
// fixed in every theme, so the red comes from the palette rather than the
// theme-dependent `text-font-danger` token, which would be too light to
// read on this page's white background in the dark themes.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
