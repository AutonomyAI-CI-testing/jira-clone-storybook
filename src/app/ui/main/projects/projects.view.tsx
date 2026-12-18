/**
 * The projects page is a full-page black canvas showing only the word "Fei".
 * The route is chromeless, so nothing else is on screen with it.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-screen items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-[var(--Green600)]">Fei</h1>
    </div>
  );
};
