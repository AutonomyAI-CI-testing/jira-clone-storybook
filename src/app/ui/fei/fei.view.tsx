// Standalone page: a plain white canvas with a single word centered in it.
// The colors are literal on purpose — the page must stay white with red text
// in every theme, so it does not use the semantic tokens. The red is the same
// value as the light theme's --color-font-danger.
export const FeiView = (): JSX.Element => {
  return (
    <div className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </div>
  );
};
