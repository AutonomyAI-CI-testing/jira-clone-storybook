// Standalone page: white canvas, a single centered word. Deliberately outside
// the __main layout so no header, sidebar or theme surface is rendered.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl leading-none text-black">
        Fei
      </h1>
    </div>
  );
}
