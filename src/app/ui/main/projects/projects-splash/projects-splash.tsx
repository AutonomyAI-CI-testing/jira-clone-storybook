/**
 * Full-bleed splash that replaces the projects index.
 *
 * The page is deliberately black whatever theme is active, so the wordmark is
 * the only thing on screen. Its green is the semantic success font color, so
 * it comes from the design system rather than a hardcoded hex.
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
