// Standalone page. Deliberately bare: a white background with a single
// centered word, no layout chrome, navigation or decoration.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl leading-none text-[#ff0000]">
        Fei
      </h1>
    </div>
  );
}
