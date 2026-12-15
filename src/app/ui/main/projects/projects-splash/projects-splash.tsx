/**
 * Full-bleed splash that replaces the projects index.
 *
 * It deliberately opts out of the themable surface tokens: the page is black
 * and the wordmark is green whichever theme is active, so it reads the same
 * for every user. The green is the semantic success font color, so it still
 * comes from the design system rather than a hardcoded hex.
 */
export const ProjectsSplash = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-9xl leading-none text-font-success">
        Fei
      </h1>
    </div>
  );
};
