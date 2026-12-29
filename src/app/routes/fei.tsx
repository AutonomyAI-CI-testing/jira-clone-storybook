// A minimal standalone page: "Fei" centered on a white background.
// It lives outside the __main layout on purpose, so it carries no app chrome
// (header, sidebar) and needs no session.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
