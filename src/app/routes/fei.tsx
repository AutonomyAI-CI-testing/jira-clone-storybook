// Standalone page: a white canvas with the word "Fei" centred on it.
// Colours are literal (not semantic tokens) on purpose: the page must stay
// white with red text in every theme.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-[6rem] leading-none text-[#ff0000]">
        Fei
      </h1>
    </div>
  );
}
