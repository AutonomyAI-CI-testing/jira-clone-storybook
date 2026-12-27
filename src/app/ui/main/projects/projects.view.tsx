export const ProjectsView = (): JSX.Element => {
  // Fixed to the viewport so the splash covers the app shell (header
  // included): this page shows nothing but the word.
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl leading-none text-[color:var(--Green400)]">
        Fei
      </h1>
    </div>
  );
};
