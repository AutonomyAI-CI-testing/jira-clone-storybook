// Standalone page: nothing but the wordmark, centred on a white background.
// The colours are pinned literals rather than the themed tokens, so the page
// stays the same in every theme (the themed red goes pale on white in dark
// mode). The red is the palette's Red700.
export default function FeiRoute() {
  return (
    <main className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#ca3521]">Fei</h1>
    </main>
  );
}
