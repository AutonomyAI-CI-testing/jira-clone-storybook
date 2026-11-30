export default function FeiRoute() {
  return (
    // The page is always white, so it pins the light palette: the red text token
    // would otherwise resolve to a pale red on white in the dark themes.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
