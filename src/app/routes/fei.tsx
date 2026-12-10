// Standalone page: white background with "Fei" centered, and nothing else.
// It sits outside the `__main` layout on purpose, so no header or sidebar is
// rendered. `bg-white` keeps the page white in every theme, and the `light`
// token scope pins the text red to its light-theme value, which would
// otherwise flip to a pale salmon in the dark themes.
export default function FeiRoute() {
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
