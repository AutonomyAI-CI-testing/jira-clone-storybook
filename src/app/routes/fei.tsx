// Standalone page: a white sheet with a single word on it.
// The colours are fixed values on purpose instead of the elevation/font tokens:
// this page must look the same in every theme (light, dark, lava, lime, barbie).
// The red is the design system's accent red (--Red600).
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
