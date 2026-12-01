export default function FeiRoute() {
  return (
    // The page is a fixed light surface, so it pins the light theme: the dark
    // theme's red would be barely legible on the white background.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-font-danger">Fei</h1>
    </div>
  );
}
