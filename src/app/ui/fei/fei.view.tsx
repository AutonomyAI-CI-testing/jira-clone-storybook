// The page is deliberately theme-independent: the white background and the red
// word are fixed values, not theme tokens, so it reads the same in every theme.
// #e34935 is the design system's Signal Red.
export const FeiView = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </div>
  );
};
