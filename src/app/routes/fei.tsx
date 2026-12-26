// A deliberately bare page: a white canvas with the "Fei" wordmark alone in
// the centre. White and black are used literally (both are keys in the
// Tailwind palette) so the page looks identical in every theme — the semantic
// elevation/font tokens flip with the theme and would not stay white.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </main>
  );
}
