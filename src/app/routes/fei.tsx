// Standalone page: a plain white surface with the word "Fei" centered on it.
// The `light` class scopes the semantic tokens to the light theme, so the page
// stays white-on-ink no matter which theme the visitor has chosen.
export default function FeiRoute() {
  return (
    <div className="light flex h-full items-center justify-center bg-elevation-surface">
      <h1 className="font-primary-black text-5xl text-font">Fei</h1>
    </div>
  );
}
