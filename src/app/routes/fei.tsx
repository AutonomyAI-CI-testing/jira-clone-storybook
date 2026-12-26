// A deliberately bare page: a white canvas with the "Fei" wordmark alone in
// the centre. White, black and red are taken literally from the palette
// (--Red600 is the design system's accent red) so the page looks identical in
// every theme — the semantic font/elevation tokens flip with the theme, and
// the danger red would land on a near-invisible light red against this white.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
