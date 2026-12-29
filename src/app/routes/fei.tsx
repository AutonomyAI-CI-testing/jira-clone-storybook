// A deliberately plain page: a white canvas with the word "Fei" centred on it.
// The semantic tokens are theme-aware, so the surface and font tokens would
// follow the active theme (dark under the dark theme) instead of staying white
// and black. `white`/`black` are the two literal colours the Tailwind theme
// declares, and they are what this page is specified to use.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
