// Standalone page: white background, the word "Fei" centered in large red
// type. It sits outside the `__main` layout so nothing else renders on it.
// The accent red is used rather than `text-font-danger` because this page's
// surface is always white: the danger token fades to a pale red in the dark
// themes, while the accent red stays a legible red in every theme.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-icon-accent-red">Fei</h1>
    </div>
  );
}
