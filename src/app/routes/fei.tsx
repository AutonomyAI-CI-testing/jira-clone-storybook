// Standalone page: a plain white screen with "Fei" centered.
// Lives outside the __main layout on purpose, so no header or sidebar renders.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="text-center font-primary-black text-5xl text-black">
        Fei
      </h1>
    </div>
  );
}
