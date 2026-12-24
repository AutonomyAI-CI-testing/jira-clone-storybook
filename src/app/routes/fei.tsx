import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// The page is deliberately theme-independent: white background and a fixed red
// text colour in every theme. A theme-aware red would wash out on the white
// background in the dark themes, so the palette's accent red is used directly.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
