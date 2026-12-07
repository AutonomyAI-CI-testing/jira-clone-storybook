export const FeiView = (): JSX.Element => {
  return (
    // This page is deliberately theme-independent (fixed white canvas), so the
    // light theme is pinned here: text-font-danger then stays the app's red in
    // every theme instead of the pale red the dark themes define.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
};
