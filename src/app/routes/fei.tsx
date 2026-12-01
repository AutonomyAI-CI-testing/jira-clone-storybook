// Standalone page: deliberately outside the __main layout, so nothing but the
// word itself is rendered — no header, no sidebar, no theming.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white text-black">
      <h1 className="font-primary-black text-8xl">Fei</h1>
    </div>
  );
}
