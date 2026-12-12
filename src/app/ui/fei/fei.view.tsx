// Standalone page: a plain white surface with the name centred on it.
// The white/black pair is deliberate — the page is asked to look the same
// in every theme, so it uses the raw `white`/`black` colours declared in
// tailwind.config.js instead of the theme-driven semantic tokens.
export const FeiView = () => {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
};
