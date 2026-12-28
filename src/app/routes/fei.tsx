// Standalone page: plain white, a single centred word, nothing else.
// It sits outside the __main layout on purpose, so no header or navigation
// is rendered around it.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
