// Standalone page: a white screen with the word "Fei" centered on it.
// It sits outside the `__main` layout on purpose, so it renders without the
// header, the sidebar or any other chrome.
//
// Both the background and the word take fixed values instead of the semantic
// theme tokens: the page is meant to look identical in every theme, so it uses
// the raw palette variable `--Red600` rather than `--color-font-danger`, which
// re-resolves to a pale red on the dark themes and would wash out on white.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
