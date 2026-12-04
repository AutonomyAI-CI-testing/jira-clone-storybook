// Standalone route: rendered outside the MainLayout, so the page is just the
// word "Fei" centered on a white background — no header, no navigation.
// The light skin is scoped to the page because the background is fixed white
// by request: without it the red word would resolve to the dark skin's salmon
// and lose all contrast against the white.
export default function FeiRoute() {
  return (
    <div className="light flex h-full items-center justify-center bg-elevation-surface">
      <p className="font-primary-black text-5xl text-font-danger">Fei</p>
    </div>
  );
}
