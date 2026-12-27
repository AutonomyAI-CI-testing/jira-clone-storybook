// Standalone page, deliberately outside the main layout: no header, no sidebar.
// It opts out of the themeable surface/font tokens on purpose, so the page is
// always a white sheet with red type no matter which theme is active.
// The red is a literal because the semantic token for red text flips per theme
// (--color-font-danger is Red800 in light, Red300 in dark) and Red300 is too
// pale to read on the page's fixed white background. This is the design
// system's danger text red, Red800.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#ae2a19]">Fei</h1>
    </div>
  );
}
