// A plain standalone page: the word "Fei" centered on a white ground.
// It deliberately sits outside the `__main` layout, so it renders with no
// header, sidebar or other chrome. The ground stays white in every theme, so
// the light palette is pinned on the page as well: without it the word would
// take the dark theme's pale red and lose its contrast against the white.
export default function FeiRoute() {
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
