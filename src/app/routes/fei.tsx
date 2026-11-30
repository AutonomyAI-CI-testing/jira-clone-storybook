// Standalone page: nothing but "Fei" centered on a white background.
// It sits outside the __main layout on purpose, so it renders with no
// header, sidebar or other chrome around it.
// The palette is fixed rather than theme-driven: the page must stay white
// with one red word, so it reads the raw palette token directly instead of
// the semantic danger token (which flips to a pale pink in dark mode and
// would wash out on a white page).
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
