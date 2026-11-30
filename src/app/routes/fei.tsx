// Standalone page: nothing but "Fei" centered on a white background.
// It sits outside the __main layout on purpose, so it renders with no
// header, sidebar or other chrome around it.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </div>
  );
}
