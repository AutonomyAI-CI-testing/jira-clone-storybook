// Standalone page: a plain white screen with a single centered word.
// It sits outside the __main layout on purpose, so no header or sidebar shows.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full bg-white text-black flex-center">
      <h1 className="font-primary-black text-5xl">Fei</h1>
    </div>
  );
}
