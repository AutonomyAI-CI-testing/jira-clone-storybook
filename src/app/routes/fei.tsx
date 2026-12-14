// Standalone page: a plain white canvas with a single centred word.
// The white surface, the text colour and the red all bypass the theme
// tokens on purpose: the page is theme-independent, so it looks the same
// whichever of the app's themes is selected.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
