import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// A deliberately bare page: one word, centred, on a plain white canvas.
// It opts out of the theme on purpose so it stays white in every theme.
export default function FeiRoute() {
  return (
    <div className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
