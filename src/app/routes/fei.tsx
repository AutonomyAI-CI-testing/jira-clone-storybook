export default function FeiRoute() {
  return (
    // The page pins itself to the light theme: it is white whichever theme the
    // visitor is on, so its red has to be the light theme's red too.
    <div className="light flex h-full items-center justify-center bg-elevation-surface">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
