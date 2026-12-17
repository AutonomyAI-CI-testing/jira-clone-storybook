// Deliberately theme-independent: a plain white page with a single word on it,
// so the background and text colour are fixed rather than token-mapped. The red
// is the palette's Red700 primitive for the same reason: the semantic danger
// alias flips to a pale red under the dark, lava and lime themes, which would be
// unreadable on the fixed white background.
export default function FeiRoute() {
  return (
    <main className="grid min-h-screen place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[color:var(--Red700)]">
        Fei
      </h1>
    </main>
  );
}
