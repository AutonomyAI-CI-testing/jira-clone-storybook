export default function FeiRoute() {
  return (
    // Scoped to the light theme: the page keeps its own white surface in every
    // theme, so its text must not follow the app's theme-dependent tokens.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
