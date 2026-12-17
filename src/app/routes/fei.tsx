// Standalone page: deliberately outside the main layout so nothing else
// (header, sidebar, navigation) renders around it.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
