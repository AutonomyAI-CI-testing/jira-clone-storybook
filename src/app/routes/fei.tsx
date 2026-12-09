// Standalone page: white background, the word "Fei" centered in large black
// type. It sits outside the `__main` layout so nothing else renders on it.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-black">Fei</h1>
    </div>
  );
}
