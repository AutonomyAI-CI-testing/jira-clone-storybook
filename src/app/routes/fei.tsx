// Standalone page: the word "Fei" centered on a white page.
// Registered outside the __main layout so no header or sidebar is rendered.
//
// The page is deliberately theme-independent (a literal white surface), so it is
// pinned to the light palette: the semantic danger token then resolves to the
// light theme's red on white, whichever theme the app itself is in. Unpinned, the
// same token resolves to a pale red in the dark/lava/lime themes and the word
// would wash out on this always-white page.
export default function FeiRoute() {
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
