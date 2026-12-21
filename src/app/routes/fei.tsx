// Standalone page: a single word, centered on a white background.
// The page keeps its own fixed palette (a white background with one colour of text)
// rather than the theme's semantic tokens, so the background and the word look the
// same whichever theme is active. The red is the light theme's danger red, chosen
// directly so it does not turn pale against the white background in dark themes.
export default function FeiRoute() {
  return (
    <div className="flex h-full min-h-dvh w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[color:var(--Red700)]">
        Fei
      </h1>
    </div>
  );
}
