// Standalone page: a plain white canvas with "Fei" centered in the largest
// display cut. It sits outside the main layout on purpose, so no header or
// sidebar frames it.
export default function FeiRoute() {
  return (
    <main className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
