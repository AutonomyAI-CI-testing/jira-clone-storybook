// Standalone page: it sits outside the __main layout, so there is no header,
// no navigation and no other chrome — just the word, centred on white.
// It deliberately opts out of the theme system: the page is always white, so
// the red is pinned to the light-surface red rather than the theme-following
// --color-font-danger, which would wash out on this background in dark mode.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
