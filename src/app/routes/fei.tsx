// Standalone page: a plain white screen with a single centered word.
// It sits outside the __main layout on purpose, so no header or sidebar shows.
//
// The background is always white and the word always the same red, so this
// page ignores the active theme on purpose. That is why it reads the raw
// --Red800 ramp step (the value text-font-danger uses in the light themes)
// instead of the semantic token: on a fixed white surface, the semantic token
// would resolve to a pale red in the dark theme and lose its contrast.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
