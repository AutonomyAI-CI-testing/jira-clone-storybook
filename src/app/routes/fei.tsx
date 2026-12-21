// Standalone page: a fixed white surface in every theme, so its colours are
// deliberately theme-independent (white background, red text) rather than
// following the themed --color-font-* aliases, which would go pale on white
// in the dark/lava/lime themes. --Red800 is the same red those aliases use
// for text in the light theme.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <span className="font-primary-black text-5xl text-[var(--Red800)]">
        Fei
      </span>
    </div>
  );
}
