// Deliberately plain: a single word centred on a white page, with no app
// chrome around it. The white background and black text are fixed on purpose
// so the page looks the same in every theme.
export const FeiView = () => (
  <div className="grid h-full place-items-center bg-white">
    <h1 className="font-primary-black text-5xl text-black">Fei</h1>
  </div>
);
