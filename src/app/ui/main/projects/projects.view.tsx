export const ProjectsView = (): JSX.Element => {
  return (
    <main className="flex h-full w-full items-center justify-center bg-black">
      {/*
        Fixed green on a fixed black canvas: this page is deliberately
        theme-independent, so it reads from the palette layer (`--Green600`)
        instead of the per-theme semantic tokens.
      */}
      <h1 className="font-primary-black text-[clamp(4rem,18vw,14rem)] leading-none text-[color:var(--Green600)]">
        Fei
      </h1>
    </main>
  );
};
