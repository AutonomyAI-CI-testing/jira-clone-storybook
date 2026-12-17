export const FeiView = (): JSX.Element => {
  return (
    // The page keeps its own white surface in every theme, so the light
    // palette is scoped here to keep the text legible on it.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
};
