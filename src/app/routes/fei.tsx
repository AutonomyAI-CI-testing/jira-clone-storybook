// Standalone page: a plain white screen with "Fei" centered.
// Lives outside the __main layout on purpose, so no header or sidebar renders.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      {/* Red600 is the raw palette token, not a themed one: this page keeps a
          fixed white ground, so the red must not shift with the app theme. */}
      <h1 className="text-center font-primary-black text-5xl text-[var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}
