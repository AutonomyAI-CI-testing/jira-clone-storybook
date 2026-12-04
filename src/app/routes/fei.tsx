// Standalone route: rendered outside the MainLayout, so the page is just the
// word "Fei" centered on a white background — no header, no navigation.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <p className="font-primary-black text-5xl text-black">Fei</p>
    </div>
  );
}
