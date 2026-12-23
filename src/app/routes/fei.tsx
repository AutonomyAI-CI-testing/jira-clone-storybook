export default function FeiRoute() {
  return (
    // The page is always white, so its palette is pinned to the light theme:
    // the danger role then resolves to its dark red instead of the dark
    // theme's pale one, which would be unreadable on white.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
