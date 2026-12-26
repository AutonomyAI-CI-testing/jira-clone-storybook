// Deliberately plain: a single word centred on a white page, with no app
// chrome around it. The page carries its own colours, so it looks the same in
// every theme: the wrapper pins the light theme, which keeps the white surface
// and a readable red for the text wherever the app's theme is set.
export const FeiView = () => (
  <div className="light grid h-full place-items-center bg-white">
    <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
  </div>
);
