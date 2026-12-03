// Splash page: a plain black screen with a single word on it. The palette has
// no black and no plain red or green, so this page uses literal values rather
// than a semantic token.
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl text-[#00ff00]">Fei</h1>
    </div>
  );
};
