export const FeiView = () => {
  return (
    // The page is pinned to the light theme so it always renders as a white
    // canvas with the design system's red ink, whatever theme the visitor has
    // selected.
    <div className="light flex h-full items-center justify-center bg-elevation-surface">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
};
