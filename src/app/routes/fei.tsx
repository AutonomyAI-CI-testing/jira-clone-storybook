// Standalone page: white canvas, a single centered word. It deliberately sits
// outside the __main layout so nothing else renders around it.
export default function FeiRoute() {
  return (
    <div className="flex h-full min-h-screen w-full flex-center bg-white">
      <h1 className="font-primary-black text-7xl text-black">Fei</h1>
    </div>
  );
}
