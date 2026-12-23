export const FeiView = () => {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      {/* Pinned to the palette red, not the themed danger role: the page keeps a
          white background in every theme, where the dark theme's light red fades. */}
      <h1 className="font-primary-black text-5xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
};
