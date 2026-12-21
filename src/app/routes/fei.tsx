// Standalone page: the word "Fei" centered on a white page.
// Registered outside the __main layout so no header or sidebar is rendered.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
