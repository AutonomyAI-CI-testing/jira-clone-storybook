// A plain standalone page: the word "Fei" centered on a white ground.
// It deliberately sits outside the `__main` layout, so it renders with no
// header, sidebar or theme-dependent surface behind it.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
