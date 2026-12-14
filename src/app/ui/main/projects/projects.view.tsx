/**
 * The projects page: a full-bleed black screen showing only the wordmark.
 * The shared header is kept out of this route (see `MainLayout` and
 * `routes/__main/projects/index.tsx`).
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-icon-accent-green">
        Fei
      </h1>
    </div>
  );
};
