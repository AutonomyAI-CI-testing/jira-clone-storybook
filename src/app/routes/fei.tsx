// Deliberately theme-independent: the white background and the red wordmark are
// specified values, so the semantic colour tokens (which shift with the active
// theme) are not used here.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </div>
  );
}
